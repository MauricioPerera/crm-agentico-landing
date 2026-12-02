const tabs = [...document.querySelectorAll('[data-preview]')];
const panel = document.getElementById('demo');
const previews = {
  whatsapp: [
    ['↙', 'mint', 'Mensaje de un chat autorizado', 'Cliente · Proyecto Aurora', '10:38'],
    ['◷', 'peach', 'Revisar propuesta final', 'Recordatorio para hoy', '15:00'],
    ['⌑', 'lilac', 'Propuesta de proyecto.pdf', 'Adjunto verificado en Drive', '10:41'],
  ],
  tareas: [
    ['◷', 'peach', 'Revisar propuesta final', 'Pendiente · Proyecto Aurora', '15:00'],
    ['◷', 'mint', 'Confirmar entregables', 'En curso · Proyecto Aurora', 'Mañana'],
    ['✓', 'lilac', 'Revisar el primer borrador', 'Completada · Proyecto Aurora', 'Ayer'],
  ],
  drive: [
    ['⌑', 'lilac', 'Propuesta de proyecto.pdf', 'Adjunto verificado', 'PDF'],
    ['⌑', 'mint', 'Reporte de avance', 'Proyecto Aurora', 'Docs'],
    ['⌑', 'peach', 'Registro de entregables', 'Proyecto Aurora', 'Sheets'],
  ],
};
function select(button) {
  for (const tab of tabs) {
    const active = tab === button;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
  }
  panel.setAttribute('aria-labelledby', button.id);
  panel.replaceChildren(...previews[button.dataset.preview].map(([glyph, color, title, description, time]) => {
    const row = document.createElement('div');
    row.className = 'item';
    const icon = document.createElement('span');
    icon.className = 'item-icon ' + color;
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = glyph;
    const text = document.createElement('div');
    const heading = document.createElement('b');
    const caption = document.createElement('small');
    heading.textContent = title;
    caption.textContent = description;
    text.append(heading, caption);
    const end = document.createElement('time');
    end.textContent = time;
    row.append(icon, text, end);
    return row;
  }));
}
for (const [index, tab] of tabs.entries()) {
  tab.addEventListener('click', () => select(tab));
  tab.addEventListener('keydown', event => {
    const offset = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!offset) return;
    event.preventDefault();
    const target = tabs[(index + offset + tabs.length) % tabs.length];
    select(target);
    target.focus();
  });
}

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
