const urlInput = document.getElementById("redirectUrl");
const status = document.getElementById("status");

chrome.storage.sync.get("redirectUrl", ({ redirectUrl }) => {
  urlInput.value = redirectUrl || "https://chat.openai.com/";
});

// Map buttons to AI URLs
const aiSites = {
  chatgpt: "https://chat.openai.com/",
  gemini: "https://gemini.google.com/",
  claude: "https://claude.ai/",
  perplexity: "https://www.perplexity.ai/"
};

document.querySelectorAll(".chatgpt, .gemini, .claude, .perplexity").forEach(btn => {
  btn.addEventListener("click", () => {
    const key = btn.classList[0];
    const newUrl = aiSites[key];
    chrome.storage.sync.set({ redirectUrl: newUrl }, () => {
      showStatus(`✅ Redirecting to ${btn.textContent}`);
    });
  });
});

document.getElementById("saveBtn").addEventListener("click", () => {
  const newUrl = urlInput.value.trim();
  if (newUrl) {
    chrome.storage.sync.set({ redirectUrl: newUrl }, () => {
      showStatus("✅ Custom redirect URL saved!");
    });
  }
});

function showStatus(msg) {
  status.textContent = msg;
  setTimeout(() => (status.textContent = ""), 2000);
}
