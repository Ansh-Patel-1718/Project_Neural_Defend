/* Makes caller audio visible: a pill shows while a caller clip plays, and if the
   browser blocks autoplay, a "Tap to hear the caller" button plays it on a real tap. */

const SPEAKING = '🔊 Caller is speaking: turn your volume up';

function pill(): HTMLDivElement {
  let d = document.getElementById('ndAud') as HTMLDivElement | null;
  if (d) return d;
  d = document.createElement('div');
  d.id = 'ndAud';
  d.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:9999;font:600 14px Inter,system-ui,sans-serif;border-radius:999px;padding:12px 20px;display:none;align-items:center;gap:10px;box-shadow:0 20px 50px -20px rgba(0,0,0,.8)';
  document.body.appendChild(d);
  return d;
}

function show(text: string, bg: string, fg: string, onClick?: () => void) {
  const d = pill();
  d.textContent = text;
  d.style.background = bg;
  d.style.color = fg;
  d.style.display = 'flex';
  d.style.cursor = onClick ? 'pointer' : 'default';
  d.onclick = onClick ?? null;
}

function hide() {
  const d = document.getElementById('ndAud');
  if (d) d.style.display = 'none';
}

export function installAudioIndicator() {
  const original = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function (this: HTMLMediaElement) {
    const el = this;
    const p = original.call(el);
    el.addEventListener('playing', () => show(SPEAKING, '#43E6A0', '#07080b'), { once: true });
    el.addEventListener('ended', hide, { once: true });
    el.addEventListener('pause', () => window.setTimeout(() => { if (el.paused) hide(); }, 300), { once: true });
    p?.catch((e: unknown) => {
      if (e instanceof DOMException && e.name === 'NotAllowedError') {
        show('▶ Tap here to hear the caller', '#fff', '#07080b', () => {
          original.call(el)
            .then(() => show(SPEAKING, '#43E6A0', '#07080b'))
            .catch(() => show('Your browser is blocking audio. Open this page in Chrome.', '#FF515B', '#fff'));
        });
      }
    });
    return p;
  };
}
