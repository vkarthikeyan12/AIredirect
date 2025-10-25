# AI Redirector Chrome Extension

AI Redirector is a simple Chrome extension that lets you **redirect any website** to your favorite AI assistant. Quickly switch between popular AI platforms like **ChatGPT, Google Gemini, Claude, Perplexity**, or use a **custom AI URL** of your choice.

---

## Features

- Redirect all websites to a selected AI assistant.
- Quick-select buttons for popular AI platforms:
  - ChatGPT
  - Google Gemini
  - Anthropic Claude
  - Perplexity AI
- Save and use a custom AI URL.
- Fully compatible with **Chrome Manifest V3**.

---

## Installation

1. Download or clone this repository.
2. Open Chrome and go to `chrome://extensions/`.
3. Enable **Developer Mode** (top-right corner).
4. Click **Load unpacked** and select the extension folder.
5. Click the extension icon to open the popup.
6. Choose a popular AI or enter a custom AI URL to start redirecting.

---

## Usage

1. Click the extension icon in Chrome.
2. Select a popular AI or type a custom URL.
3. Every website you visit will automatically redirect to your selected AI.

---

## Folder Structure

```
ai-redirect-extension/
│
├── manifest.json # Chrome extension manifest
├── background.js # Handles website redirection
├── popup.html # Extension popup UI
├── popup.js # Handles popup interactions
└── icon.png # Extension icon
```

---

## Supported AI Platforms

- [ChatGPT](https://chat.openai.com/)
- [Google Gemini](https://gemini.google.com/)
- [Anthropic Claude](https://claude.ai/)
- [Perplexity AI](https://www.perplexity.ai/)
- Any custom AI URL

---

## Notes

- Built using **Chrome Manifest V3** and `declarativeNetRequest` API.
- Prevents infinite redirect loops by detecting if you are already on the selected AI site.
- Works on all URLs (`<all_urls>`) for main frame navigation.

---

## License

This project is open-source and free to use. No license restrictions.