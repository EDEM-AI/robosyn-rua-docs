// Keep a plain download link as the fallback for older browsers and no JavaScript.
document.addEventListener("DOMContentLoaded", () => {
  const clips = document.querySelectorAll('article a[href$=".mp4"]');
  if (!clips.length || !window.HTMLDialogElement) return;
  const dialog = document.createElement("dialog");
  dialog.className = "rua-player";
  dialog.setAttribute("aria-labelledby", "clip-title");
  dialog.innerHTML = '<header><strong id="clip-title"></strong><a download>Download</a>' +
    '<button type="button">Close</button></header><video controls playsinline></video>';
  document.body.append(dialog);
  const video = dialog.querySelector("video");
  dialog.querySelector("button").onclick = () => dialog.close();
  dialog.addEventListener("keydown", event => {
    if (event.key === "Escape" && !document.fullscreenElement) {
      event.preventDefault();
      dialog.close();
    }
  });
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    if (dialog.open) return;
    video.pause();
    video.removeAttribute("src");
    video.load();
  });
  for (const clip of clips) {
    const task = clip.closest("tr")?.querySelector("td")?.textContent.trim();
    const label = task ? task + " · " + clip.textContent.trim() : "Click Bell · Episode 1";
    clip.setAttribute("aria-label", "Play " + label);
    clip.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      dialog.querySelector("strong").textContent = label;
      dialog.querySelector("a").href = clip.href;
      video.src = clip.href;
      dialog.showModal();
      video.play().catch(() => {}); // Native playback controls stay available.
    });
  }
});
