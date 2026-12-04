// content.js

(function () {

  const links = new Set();

  // Scan balises HTML
  document.querySelectorAll("video, source, a").forEach((el) => {

    const src = el.src || el.href;

    if (src && src.includes(".m3u8")) {
      links.add(src);
    }

  });

  // Scan du HTML brut
  const html = document.documentElement.innerHTML;

  const regex = /https?:\/\/[^\s"'<>]+\.m3u8/gi;

  const matches = html.match(regex);

  if (matches) {
    matches.forEach(link => links.add(link));
  }

  // Scan iframes
  document.querySelectorAll("iframe").forEach((iframe) => {

    try {

      const iframeDoc =
        iframe.contentDocument ||
        iframe.contentWindow.document;

      const iframeHTML = iframeDoc.documentElement.innerHTML;

      const iframeMatches = iframeHTML.match(regex);

      if (iframeMatches) {
        iframeMatches.forEach(link => links.add(link));
      }

    } catch (e) {
      // iframe cross-origin
    }

  });

  // Sauvegarde
  if (links.size > 0) {

    browser.storage.local.get("m3u8Links").then((result) => {

      const existing = result.m3u8Links || [];

      const merged = [
        ...new Set([
          ...existing,
          ...Array.from(links)
        ])
      ];

      browser.storage.local.set({
        m3u8Links: merged
      });

    });

  }

})();