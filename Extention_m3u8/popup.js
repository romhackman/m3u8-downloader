// popup.js

async function loadLinks() {

  const container =
    document.getElementById("links");

  const data =
    await browser.storage.local.get("m3u8Links");

  const links = data.m3u8Links || [];

  container.innerHTML = "";

  if (links.length === 0) {

    container.innerHTML =
      "<p>Aucun lien trouvé.</p>";

    return;
  }

  links.forEach((link) => {

    const div = document.createElement("div");

    div.className = "link";

    div.innerHTML = `
      <div>${link}</div>

      <button class="small-btn"
              data-copy="${link}">
        Copier
      </button>

      <button class="small-btn"
              data-download="${link}">
        Télécharger M3U8
      </button>
    `;

    container.appendChild(div);

  });

  // Copier
  document.querySelectorAll("[data-copy]")
    .forEach((btn) => {

      btn.addEventListener("click", async () => {

        await navigator.clipboard.writeText(
          btn.dataset.copy
        );

        alert("Lien copié");

      });

    });

  // Télécharger
  document.querySelectorAll("[data-download]")
    .forEach((btn) => {

      btn.addEventListener("click", () => {

        const url = btn.dataset.download;

        browser.downloads.download({
          url,
          filename:
            `m3u8_${Date.now()}.m3u8`,
          saveAs: true
        });

      });

    });

}

async function exportJSON() {

  const data =
    await browser.storage.local.get("m3u8Links");

  const blob = new Blob(
    [
      JSON.stringify(
        data.m3u8Links || [],
        null,
        2
      )
    ],
    {
      type: "application/json"
    }
  );

  const url =
    URL.createObjectURL(blob);

  browser.downloads.download({
    url,
    filename: "cache.json",
    saveAs: true
  });

}

document.getElementById("refresh")
  .addEventListener("click", loadLinks);

document.getElementById("clear")
  .addEventListener("click", async () => {

    await browser.runtime.sendMessage({
      type: "CLEAR_LINKS"
    });

    loadLinks();

  });

document.getElementById("export")
  .addEventListener("click", exportJSON);

loadLinks();