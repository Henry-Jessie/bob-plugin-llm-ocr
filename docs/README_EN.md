<div align="center">
  <h1>LLM OCR Bob Plugin</h1>
</div>

## Introduction

The LLM OCR Bob Plugin is a next-generation intelligent OCR tool that transcends the limitations of traditional OCR technology. By leveraging the power of Large Language Models (LLMs), it achieves accurate recognition of complex documents. This plugin supports mixed content recognition (e.g., text, formulas, tables), multi-column layout parsing, and preserves the original document structure.

Traditional OCR plugins (such as Baidu OCR) have the following limitations:

-   Difficulty in handling complex layouts (e.g., two-column, vertical arrangements).
-   Difficulty in recognizing mixed content (e.g., text, formulas, tables).
-   Inability to preserve the original document structure.

**Key Features**

-   **Multimodal Parsing:** Accurately recognizes formulas, code, and tables in technical documents and academic papers.
-   **Intelligent Layout Handling:** Automatically processes complex layouts such as two-column and vertical arrangements.
-   **Multiple Model Support:** Compatible with OpenAI, Gemini, and other large model APIs that support the OpenAI format.
-   **Flexible Output Formats:** Supports Markdown, plain text, and custom template exports.

## Installation

1. Install [Bob](https://bobtranslate.com/guide/#%E5%AE%89%E8%A3%85) (version >= 1.8.0).
2. Download the plugin: [llm-ocr.bobplugin](https://github.com/Henry-Jessie/bob-plugin-llm-ocr/releases/latest).
3. Obtain a [DeepSeek API key](https://platform.deepseek.com/api_keys) or a key from your chosen provider.
4. Enter the provider's API key in the plugin settings. Separate multiple keys from the same provider with commas.

## Core Functionality

### Multiple Recognition Modes

| Mode        | Use Case                  | Output Example                     |
| ----------- | ------------------------- | ---------------------------- |
| Markdown    | Academic papers/Technical documents         | Well-formatted Markdown with formulas/tables    |
| Plaintext   | Letters/Contracts/Ancient texts           | Plain text that preserves the original layout         |
| Custom      | Special format requirements             | Freely defined output structure             |

### Model and API Settings

The default model is [DeepSeek Flash](https://api-docs.deepseek.com/guides/vision/) (`deepseek-flash`). Enter a DeepSeek API key to use `https://api.deepseek.com/chat/completions`. GPT presets connect to OpenAI by default.

For other Chat Completions services that accept images, select **Custom Model**. Both the **model ID and base URL** are required. The path defaults to `/v1/chat/completions`.

For example, Gemini's OpenAI-compatible endpoint uses `https://generativelanguage.googleapis.com` as the base URL and `/v1beta/openai/chat/completions` as the path.

- Reasoning effort defaults to the model's own settings. **Off** sends `thinking.type = disabled`. The five levels send the selected value as `reasoning_effort`. Supported levels depend on the model.
- Leave temperature and maximum output tokens blank to use model defaults. The plugin sends a temperature of `0` as entered. A token limit of `0` uses the default limit.
- Custom OCR instructions require a system prompt, a user prompt, or both. The plugin preserves indentation, line breaks, and markup in the model output.
- Bob 1.20 and later receive the entire transcription as one text block. The plugin does not provide text coordinates or support in-place image translation.

## Development Guide

Run `node --test` from the repository root to run the offline tests without an API key.

If you need to develop your own OCR plugin, you can refer to the following steps:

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

-   [bob-plugin-claude-translator](https://github.com/jtsang4/bob-plugin-claude-translator)
-   [bob-plugin-qwen-translator](https://github.com/simongino/bob-plugin-qwen-translator)
