const copyButton = document.getElementById('copy-install-prompt');
const copyInstructions = document.getElementById('copy-instructions');
const installPrompt = document.getElementById('install-prompt');
const copyStatus = document.getElementById('copy-install-status');

copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(installPrompt.value);
    installPrompt.hidden = true;
    copyStatus.textContent = 'Prompt copiado. Pégalo en Codex de escritorio.';
  } catch {
    installPrompt.hidden = false;
    installPrompt.focus();
    installPrompt.select();
    copyStatus.textContent = 'Copia el texto seleccionado y pégalo en Codex de escritorio.';
  }
});
copyButton.hidden = false;
copyInstructions.hidden = false;
