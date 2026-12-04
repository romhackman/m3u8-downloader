// background.js

let foundLinks = [];

browser.webRequest.onCompleted.addListener(
  (details) => {
    const url = details.url;

    if (url.includes(".m3u8")) {
      if (!foundLinks.includes(url)) {
        foundLinks.push(url);

        browser.storage.local.set({
          m3u8Links: foundLinks
        });

        console.log("[M3U8 trouvé]", url);
      }
    }
  },
  {
    urls: ["<all_urls>"]
  }
);

browser.runtime.onMessage.addListener((message) => {

  if (message.type === "GET_LINKS") {
    return Promise.resolve(foundLinks);
  }

  if (message.type === "CLEAR_LINKS") {
    foundLinks = [];

    browser.storage.local.set({
      m3u8Links: []
    });
  }

});