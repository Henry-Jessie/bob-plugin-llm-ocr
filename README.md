<h4 align="right">
  <strong>简体中文</strong> | <a href="https://github.com/Henry-Jessie/bob-plugin-llm-ocr/blob/main/docs/README_EN.md">English</a>
</h4>

<div>
  <h1 align="center">LLM OCR Bob Plugin</h1>
</div>

## 简介

LLM OCR Bob 插件是一款新一代智能 OCR 工具，它突破了传统 OCR 技术的限制，利用大型语言模型 (LLM) 实现了对复杂文档的精准识别。该插件支持混合内容识别（如文本、公式、表格）、多栏排版解析，并且能够完整地保持原始文档的结构。

传统的 OCR 插件（例如百度 OCR）存在以下局限性：

-   难以处理复杂排版（如双栏、纵向排列等）
-   难以识别混合内容（如文本、公式、表格）
-   无法保持原始文档的结构

**特色功能**

-   **多模态解析：**  精准识别技术文档、学术论文中的公式、代码和表格。
-   **智能排版：**  自动处理双栏、纵向排列等复杂版式。
-   **多模型支持：**  兼容 OpenAI、Gemini 以及支持 OpenAI 格式的大模型 API。
-   **格式输出：**  支持 Markdown、纯文本以及自定义模板导出。

## 安装方法

1. 安装 [Bob](https://bobtranslate.com/guide/#%E5%AE%89%E8%A3%85) (版本 >= 1.8.0)
2. 下载插件: [llm-ocr.bobplugin](https://github.com/Henry-Jessie/bob-plugin-llm-ocr/releases/latest)
3. 获取 [DeepSeek API Key](https://platform.deepseek.com/api_keys)，或准备所选服务商的 API Key。
4. 在插件配置中填写对应的 API Key。同一服务商的多个 Key 可用英文逗号分隔。

## 核心功能

### 多场景识别模式
| 模式       | 适用场景                  | 输出示例                     |
|------------|-------------------------|----------------------------|
| Markdown   | 学术论文/技术文档         | 带公式/表格的规范Markdown    |
| Plaintext  | 普通文本                 | 保持原始版式的纯文本         |
| Custom     | 特殊格式需求             | 自由定义输出结构             |


### 模型与接口配置

默认使用 [DeepSeek Flash](https://api-docs.deepseek.com/zh-cn/guides/vision/)（`deepseek-flash`）。使用官方服务只需填写 DeepSeek API Key，默认请求地址为 `https://api.deepseek.com/chat/completions`。GPT 预设默认连接 OpenAI。

接入其他支持图片输入的 Chat Completions 兼容服务时，选择「自定义模型」。**模型名和 Base URL 必填**，接口路径默认为 `/v1/chat/completions`。

例如，使用 Gemini 时，Base URL 填 `https://generativelanguage.googleapis.com`，接口路径填 `/v1beta/openai/chat/completions`。

- 推理强度选「默认」时由模型决定，选「关闭」时发送 `thinking.type = disabled`。其余五档按所选值发送 `reasoning_effort`，实际支持的档位取决于模型。
- 温度和最大输出 Token 数留空时使用模型默认值。温度填 `0` 会发送该值，最大输出 Token 数填 `0` 等同于留空。
- OCR 模式选择「自定义指令」时，系统指令和用户指令至少填写一项。插件保留模型返回的缩进、换行和标记。
- Bob 1.20 及以上将整段识别结果作为一个文本块接收。插件不提供文字坐标，不支持原图翻译。

## 开发指南

在仓库根目录运行 `node --test` 即可执行离线测试，无需 API Key。

如果需要开发自己的 OCR 插件，可以参考以下步骤：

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

-   [bob-plugin-claude-translator](https://github.com/jtsang4/bob-plugin-claude-translator)
-   [bob-plugin-qwen-translator](https://github.com/simongino/bob-plugin-qwen-translator)

