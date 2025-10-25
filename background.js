const RULE_ID = 1;
let redirectUrl = "https://chat.openai.com/";

// Initialize redirect rule on install
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.sync.get("redirectUrl", ({ redirectUrl: saved }) => {
    redirectUrl = saved || "https://chat.openai.com/";
    updateRedirectRule(redirectUrl);
  });
});

// Update redirect when user changes AI
chrome.storage.onChanged.addListener((changes) => {
  if (changes.redirectUrl) {
    redirectUrl = changes.redirectUrl.newValue;
    updateRedirectRule(redirectUrl);
  }
});

function updateRedirectRule(url) {
  // Clear existing rule and add new redirect rule
  chrome.declarativeNetRequest.updateDynamicRules({
    removeRuleIds: [RULE_ID],
    addRules: [
      {
        id: RULE_ID,
        priority: 1,
        action: {
          type: "redirect",
          redirect: { url }
        },
        condition: {
          urlFilter: "*",
          resourceTypes: ["main_frame"]
        }
      }
    ]
  });
}
