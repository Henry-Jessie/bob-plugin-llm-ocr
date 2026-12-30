<div align="center">
  <h1>LLM OCR Bob Plugin</h1>
</div>

## Introduction

The LLM OCR Bob Plugin is a next-generation intelligent OCR tool that transcends the limitations of traditional OCR technology. By leveraging multimodal Large Language Models (LLMs), it achieves accurate recognition of complex documents, including mixed content (text, math formulas, tables, code), multi-column layouts, and faithful structural preservation.

Traditional OCR plugins (such as Baidu OCR) have the following limitations:

- Difficulty in handling complex layouts (e.g., two-column, vertical arrangements).
- Difficulty in recognizing mixed content (e.g., text, formulas, tables, code).
- Inability to preserve the original document structure.

**Key Features**

- **Multimodal Parsing:** Accurately transcribes inline/display LaTeX formulas, code blocks, and Markdown tables without conversational chatter or unwanted outer code fences.
- **Intelligent Layout Handling:** Follows natural reading order across multi-column and vertical layouts, prevents the model from answering questions or following instructions found inside screenshots, and returns structured `regionInfos` on Bob 1.20.0+ so tables and code blocks keep their line breaks intact.
- **Broad Model Compatibility:** Works with OpenAI (GPT-6 / GPT-5 / o-series and GPT-4o series), Gemini, and OpenAI-compatible APIs; automatically handles `max_completion_tokens` vs. `max_tokens`, optional `temperature`, `reasoning_effort`, and provider `thinking` controls.
- **Flexible Output & Validation:** Supports Markdown, plain text, and custom prompt modes, plus Bob's built-in configuration validation.

## Installation

1. Install [Bob](https://bobtranslate.com/guide/#%E5%AE%89%E8%A3%85) (version >= 1.8.0).
2. Download the plugin: [llm-ocr.bobplugin](https://github.com/Henry-Jessie/bob-plugin-llm-ocr/releases/latest).
3. Obtain an [OpenAI API Key](https://platform.openai.com/api-keys) or an API key from any OpenAI-compatible provider.
4. Enter your API Key in the plugin settings (comma-separated keys are supported for load balancing) and click Validate to test connectivity.

## Core Functionality

### Multiple Recognition Modes

| Mode      | Use Case                        | Output Highlights                                                |
| --------- | ------------------------------- | ---------------------------------------------------------------- |
| Markdown  | Academic papers/Technical docs  | Clean Markdown with `$...$` / `$$...$$`, tables, and code blocks |
| Plaintext | General text/Screenshots/Chats  | Faithful plain text without Markdown syntax pollution            |
| Custom    | Special format requirements     | Custom system prompt and/or user prompt                          |

### Model Selection & Compatibility

- **GPT-6 Luna (`gpt-6-luna`):** Fast, cost-effective vision model. For OCR, setting Reasoning Effort to `none` or `low` and leaving Temperature / Max Output Tokens blank is recommended.
- **GPT-5.4 Mini (`gpt-5.4-mini`):** Balanced speed and accuracy for complex documents.
- **GPT-4o Mini / GPT-4o:** Classic OpenAI vision models.
- **Custom Model:** Any OpenAI-compatible multimodal model (e.g., Gemini, Qwen-VL, Doubao).

> **Parameter Compatibility Notes:**
> - Leaving **Temperature** blank or **Max Output Tokens** blank/`0` omits them from the request body so reasoning models (GPT-5 / GPT-6 / o-series) work without HTTP 400 parameter errors.
> - When **Max Output Tokens** is specified, the plugin uses `max_completion_tokens` for newer OpenAI models and automatically falls back on HTTP 400 parameter mismatches for custom proxies or legacy endpoints.
> - **API Base URL** accepts a bare host (e.g. `https://api.example.com`), a versioned base (e.g. `https://api.example.com/v1`), or a full `/chat/completions` URL.

### Example: Configuring Gemini as a Custom Model

1. **Obtain API Key:** Visit [Google AI Studio](https://aistudio.google.com/) to get an API key.
2. **Configure the plugin:** Select **Custom Model** in Bob's plugin settings and enter:
   - **Custom Model Name:** `gemini-2.5-flash` (or another multimodal Gemini model)
   - **Custom API Base URL:** `https://generativelanguage.googleapis.com/v1beta/openai`
   - **Custom API URL Path:** Leave blank (automatically resolves to `/chat/completions`)

## Development Guide

If you want to develop or test this plugin locally:

### Environment Setup

1. Install type definitions:

   ```bash
   npm install --save-dev @bob-translate/types
   ```

2. Configure `tsconfig.json`:

   ```json
   {
     "compilerOptions": {
       "types": ["@bob-translate/types"]
     }
   }
   ```

### Development Documentation

Refer to the [Bob Plugin Development Documentation](https://bobtranslate.com/plugin/) for more information.

## Acknowledgements

The development of this project was inspired by the following excellent projects:

- [bob-plugin-claude-translator](https://github.com/jtsang4/bob-plugin-claude-translator)
- [bob-plugin-qwen-translator](https://github.com/simongino/bob-plugin-qwen-translator)
