const test = require('node:test');
const assert = require('node:assert/strict');
const { ocr, supportLanguages } = require('../src/main.js');

const text = '    <think>原文</think>\n\n```markdown\n| A | B |\n|---|---|\n```\n';

async function run(options = {}, {
  version = '1.20.0', image = 'iVBORw0KGgo=', content = text, finish_reason = 'stop',
  reply = { response: { statusCode: 200 }, data: { choices: [{ message: { content }, finish_reason }] } },
} = {}) {
  global.$env = { appVersion: version };
  global.$option = { apiKeys: 'test', ...options };
  const requests = [];
  global.$http = { request: async request => { requests.push(request); return reply; } };
  const results = [];
  await ocr({ image: { toBase64: () => image }, detectFrom: 'en' }, result => results.push(result));
  assert.equal(results.length, 1);
  return { ...results[0], requests };
}

test('DeepSeek Flash is the default and explicit provider settings take priority', async () => {
  const menu = require('../src/info.json').options.find(o => o.identifier === 'visionModel');
  assert.equal(menu.defaultValue, 'deepseek-flash');
  const { requests: [request] } = await run();
  assert.equal(request.body.model, menu.defaultValue);
  assert.equal(request.url, 'https://api.deepseek.com/chat/completions');
  const gpt = await run({ visionModel: 'gpt-4o-mini' });
  assert.equal(gpt.requests[0].url, 'https://api.openai.com/v1/chat/completions');
  const proxy = await run({ visionModel: menu.defaultValue, apiUrl: 'https://example.org/' });
  assert.equal(proxy.requests[0].url, 'https://example.org/v1/chat/completions');
});

test('reasoning menu sends only the selected control', async () => {
  const menu = require('../src/info.json').options.find(o => o.identifier === 'thinkingMode');
  const levels = ['low', 'medium', 'high', 'xhigh', 'max'];
  assert.equal(menu.defaultValue, 'default');
  assert.deepEqual(menu.menuValues.map(o => o.title), ['默认', '关闭', ...levels]);
  assert.deepEqual(menu.menuValues.map(o => o.value), ['default', 'disabled', ...levels]);
  for (const { value } of menu.menuValues) {
    const { requests: [{ body }] } = await run({ thinkingMode: value });
    const { model, messages, ...options } = body;
    if (value === 'default') assert.deepEqual(options, {});
    else if (value === 'disabled') assert.deepEqual(options, { thinking: { type: 'disabled' } });
    else assert.deepEqual(options, { reasoning_effort: value });
  }
});

test('custom models require an explicit base URL even when a path is set', async () => {
  const model = { visionModel: 'custom', custom_model_name: 'deepseek-flash' };
  for (const apiUrl of [undefined, '', '  ', '/']) {
    const { error, requests } = await run({ ...model, apiUrl, apiUrlPath: '/custom' });
    assert.equal(requests.length, 0);
    assert.equal(error.type, 'param');
    assert.match(error.message, /Base URL/);
  }
  const { requests } = await run({ ...model, apiUrl: 'https://example.org/' });
  assert.equal(requests[0].url, 'https://example.org/v1/chat/completions');
});

test('Bob 1.20+ preserves one intact block and omits unset parameters', async () => {
  const { requests: [{ body }], result } = await run();
  assert.deepEqual(Object.keys(body).sort(), ['messages', 'model']);
  assert.deepEqual(result, { from: 'en', regionInfos: [{ paragraphInfos: [{ texts: [{ text }] }] }] });
  assert.equal(new Set(supportLanguages()).size, supportLanguages().length);
});

test('old Bob and explicit configuration', async () => {
  const { requests: [request], result } = await run({
    visionModel: 'custom', custom_model_name: 'vision', thinkingMode: 'disabled',
    apiUrl: 'https://example.org/', apiUrlPath: '/custom', temperature: '0', max_tokens: '512',
  }, { version: '1.19.0' });
  assert.deepEqual(result, { from: 'en', texts: [{ text }] });
  assert.equal(request.url, 'https://example.org/custom');
  assert.equal(request.body.model, 'vision');
  assert.equal(request.body.temperature, 0);
  assert.equal(request.body.max_tokens, 512);
  assert.deepEqual(request.body.thinking, { type: 'disabled' });
});

test('custom prompts work independently without injected text', async () => {
  for (const prompt of [{ ocrSystemPrompt: 'sys' }, { ocrUserPrompt: 'user' }]) {
    const { requests: [{ body }], result } = await run({ ocrMode: 'custom', max_tokens: '0', ...prompt });
    assert.equal('max_tokens' in body, false);
    assert.equal(body.messages.find(m => m.role === 'system')?.content, prompt.ocrSystemPrompt);
    assert.equal(body.messages.at(-1).content.find(c => c.type === 'text')?.text, prompt.ocrUserPrompt);
    assert.equal(result.regionInfos[0].paragraphInfos[0].texts[0].text, text);
  }
});

test('invalid settings fail before sending the image', async () => {
  for (const option of [{ max_tokens: '1.5' }, { temperature: 'abc' }, { ocrMode: 'custom' }]) {
    const { error, requests } = await run(option);
    assert.equal(error.type, 'param');
    assert.equal(requests.length, 0);
  }
});

test('image type follows the file signature', async () => {
  for (const [type, image] of Object.entries({ png: 'iVBORw0KGgo=', jpeg: '/9j/', gif: 'R0lGODlh', webp: 'UklGRjAwMDBXRUJQ' })) {
    const { requests: [{ body }] } = await run({}, { image });
    assert.equal(body.messages.at(-1).content.at(-1).image_url.url, `data:image/${type};base64,${image}`);
  }
});

test('report incomplete, empty and malformed responses', async () => {
  assert.match((await run({}, { finish_reason: 'length' })).error.message, /截断/);
  assert.equal((await run({}, { content: '  ' })).error.type, 'notFound');
  assert.equal((await run({}, { content: null })).error.type, 'api');
});

test('HTTP errors preserve the server message without retry', async () => {
  const reply = { response: { statusCode: 400 }, data: { error: { message: 'unsupported max_tokens' } } };
  const { error, requests } = await run({ max_tokens: '512' }, { reply });
  assert.equal(requests.length, 1);
  assert.match(error.message, /400.*unsupported max_tokens/);
});
