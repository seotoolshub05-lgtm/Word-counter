(() => {
  const input = document.getElementById("textInput");
  if (!input) return;
  const $ = id => document.getElementById(id);
  const count = () => {
    const text = input.value;
    const trimmed = text.trim();
    const words = trimmed ? (trimmed.match(/\S+/g) || []).length : 0;
    const sentences = trimmed ? (trimmed.match(/[.!?]+(?=\s|$)/g) || []).length : 0;
    const paragraphs = trimmed ? trimmed.split(/\n\s*\n/).filter(p => p.trim()).length : 0;
    $("words").textContent = words.toLocaleString();
    $("characters").textContent = text.length.toLocaleString();
    $("noSpaces").textContent = text.replace(/\s/g, "").length.toLocaleString();
    $("sentences").textContent = sentences.toLocaleString();
    $("paragraphs").textContent = paragraphs.toLocaleString();
    const minutes = words ? Math.max(1, Math.ceil(words / 200)) : 0;
    $("reading").textContent = `${minutes} min`;
    $("status").textContent = words ? "Counting as you type" : "Ready when you are";
  };
  input.addEventListener("input", count);
  $("clearBtn").addEventListener("click", () => { input.value = ""; count(); input.focus(); });
  $("sampleBtn").addEventListener("click", () => {
    input.value = "Writing clearly starts with understanding your words. A word counter helps you track length, keep to a target, and review your writing. Use it for essays, articles, notes, and everyday projects.";
    count();
  });
  $("copyBtn").addEventListener("click", async () => {
    if (!input.value) { $("status").textContent = "There is no text to copy"; return; }
    try {
      await navigator.clipboard.writeText(input.value);
      $("status").textContent = "Text copied";
    } catch {
      input.select();
      $("status").textContent = "Select the text and copy it";
    }
  });
  const year = $("year");
  if (year) year.textContent = new Date().getFullYear();
  count();
})();