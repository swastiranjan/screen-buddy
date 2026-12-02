chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (!sender.tab) return;

  if (msg.action === "close-tab") {
    chrome.tabs.remove(sender.tab.id);
  }

  if (msg.action === "get-tab-info") {
    (async () => {
      const win = await chrome.windows.get(sender.tab.windowId);
      const tabs = await chrome.tabs.query({ windowId: sender.tab.windowId });

      // Tune these three numbers if she lands off target
        const STRIP_LEFT = 40;      // space left of the first tab
        const RIGHT_RESERVED = 352; // space right of the tabs (buttons, window controls)
        const X_OFFSET = 18;        // distance from a tab's right edge to its X        // distance from a tab's right edge to its X

      const stripWidth = win.width - RIGHT_RESERVED - STRIP_LEFT;
      const tabWidth = Math.min(240, stripWidth / tabs.length);
      const xButton = STRIP_LEFT + (sender.tab.index + 1) * tabWidth - X_OFFSET;

      sendResponse({ xFraction: xButton / win.width });
    })();
    return true; // keeps the channel open for the async reply
  }
});