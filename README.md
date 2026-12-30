<h4 align="right">
  <strong>简体中文</strong> | <a href="https://github.com/Henry-Jessie/bob-plugin-llm-ocr/blob/main/docs/README_EN.md">English</a>
</h4>

<div>
  <h1 align="center">LLM OCR Bob Plugin</h1>
</div>

## 简介

LLM OCR Bob 插件是一款新一代智能 OCR 工具，它突破了传统 OCR 技术的限制，利用大型语言模型 (LLM) 实现了对复杂文档的精准识别。该插件支持混合内容识别（如文本、公式、表格、代码）、多栏排版解析，并且能够完整地保持原始文档的结构。

传统的 OCR 插件（例如百度 OCR）存在以下局限性：

- 难以处理复杂排版（如双栏、纵向排列等）
- 难以识别混合内容（如文本、公式、表格、代码）
- 无法保持原始文档的结构

**特色功能**

- **多模态解析：** 精准识别技术文档、学术论文中的行内/行间 LaTeX 公式、代码和表格，避免输出多余解释和外层代码块包裹。
- **智能排版：** 自动按自然阅读顺序处理双栏、纵向排列等复杂版式，防止将图片中的提问或指令误当作对话执行，并适配 Bob 1.20.0+ 结构化返回格式以避免表格与代码块被错误合并换行。
- **多模型兼容：** 兼容 OpenAI（含 GPT-6 / GPT-5 / o 系列与 GPT-4o 系列）、Gemini 及各类 OpenAI 兼容 API；自动适配 `max_completion_tokens` / `max_tokens` 与可选 `temperature`，并支持 `reasoning_effort` 与 `thinking` 控制。
- **格式输出：** 支持 Markdown、纯文本以及自定义提示词模式，并内置 Bob 插件连接验证。

## 安装方法

1. 安装 [Bob](https://bobtranslate.com/guide/#%E5%AE%89%E8%A3%85) (版本 >= 1.8.0)
2. 下载插件: [llm-ocr.bobplugin](https://github.com/Henry-Jessie/bob-plugin-llm-ocr/releases/latest)
3. 获取 [OpenAI API Key](https://platform.openai.com/api-keys)（或其它兼容 OpenAI API 格式的平台 API Key）
4. 在插件配置中填入 API Key（支持英文逗号分隔多个 Key 自动负载均衡），点击「验证」即可测试连通性

## 核心功能

### 多场景识别模式

| 模式      | 适用场景              | 输出特点                                     |
| --------- | --------------------- | -------------------------------------------- |
| Markdown  | 学术论文/技术文档/代码 | 规范 Markdown，支持 `$...$` / `$$...$$`、表格与代码块 |
| Plaintext | 普通文本/截图/聊天记录 | 保持原始版式的纯净文本，不混入 Markdown 语法 |
| Custom    | 特殊格式需求          | 自由定义系统指令或用户指令（支持二选一）     |

### 模型选择与新模型适配

- **GPT-6 Luna (`gpt-6-luna`)：** 新一代高性价比视觉模型，速度快、识别准确；OCR 场景推荐将「推理强度」设为 `none` 或 `low`，并将「温度」「最大输出 token 数」留空。
- **GPT-5.4 Mini (`gpt-5.4-mini`)：** 兼顾精度与速度的通用视觉模型。
- **GPT-4o Mini / GPT-4o：** 经典 OpenAI 视觉模型。
- **自定义模型：** 兼容任意 OpenAI 格式的多模态大模型 API（如 Gemini、Qwen-VL、豆包等）。

> **参数兼容性说明：**
> - 「温度」留空及「最大输出 token 数」留空或填 `0` 时不会发送对应字段，避免 GPT-5 / GPT-6 / o 系列等推理模型报 `400` 参数错误。
> - 填写「最大输出 token 数」时，会自动为 OpenAI 新模型使用 `max_completion_tokens`，并在遇到兼容代理或旧模型报错时自动回退兼容。
> - Base URL 支持直接填写域名（如 `https://api.example.com`）、带版本前缀的地址（如 `https://api.example.com/v1`）或完整 `/chat/completions` 地址。

### 配置 Gemini 自定义模型示例

1. **获取 API Key：** 访问 [Google AI Studio](https://aistudio.google.com/) 获取 API Key。
2. **配置插件：** 在 Bob 插件配置中选择「自定义模型」，并输入以下信息：
   - **自定义模型名：** `gemini-2.5-flash`（或其它最新多模态 Gemini 模型）
   - **自定义 API Base URL：** `https://generativelanguage.googleapis.com/v1beta/openai`
   - **自定义 API URL Path：** 留空即可自动补全 `/chat/completions`

## 开发指南

如果需要开发或调试本插件，可以参考以下步骤：

### 环境准备

1. 安装类型定义：

   ```bash
   npm install --save-dev @bob-translate/types
   ```

2. 配置 `tsconfig.json`：

   ```json
   {
     "compilerOptions": {
       "types": ["@bob-translate/types"]
     }
   }
   ```

### 开发文档

参考 [Bob Plugin Development Docs](https://bobtranslate.com/plugin/) 和 [Bob Plugin Types Docs](https://github.com/liby/bob-translate-types) 了解更多信息。

## 感谢

本项目的开发受到以下优秀项目的启发：

- [bob-plugin-claude-translator](https://github.com/jtsang4/bob-plugin-claude-translator)
- [bob-plugin-qwen-translator](https://github.com/simongino/bob-plugin-qwen-translator)
