// Launcher buttons (identical copy in every mod that uses it). Every button is its own floating, draggable icon: drag to move it,
// click to open. The position is remembered per button. API: const d = getDock(); const h = d.add(id, { title, icon, onClick, order });
// h.setVisible(bool); h.remove().  (getDock keeps its old argument, which is ignored, so the mods need no other change.)
const STORE = 'ro-mod-btn-';
const SLOTS = [10, 11, 12, 30, 31, 32, 34, 35];   // default place on the right edge, one under the other, by the mod's order number
let extra = 0;

export function getDock() {
    return {
        v: 2,
        add(id, { title, icon, onClick, order = 50 }) {
            const slot = SLOTS.indexOf(order) >= 0 ? SLOTS.indexOf(order) : SLOTS.length + extra++;
            const host = document.createElement('div');
            const shadow = host.attachShadow({ mode: 'open' });
            shadow.innerHTML = `<style>
                .b { position: fixed; z-index: 8999; display: none; width: 56px; padding: 0; border: 0; background: none; line-height: 0; cursor: pointer; touch-action: none; user-select: none; -webkit-user-select: none;
                     filter: drop-shadow(0 2px 4px rgba(60, 60, 120, .45)); transition: transform .12s, filter .12s; }
                .b.show { display: block; } .b:hover { transform: translateY(-2px); filter: brightness(1.05) drop-shadow(0 3px 5px rgba(60, 60, 120, .5)); } .b:active { transform: scale(.95); }
                .b img { display: block; width: 56px; pointer-events: none; -webkit-user-drag: none; }
                @container style(--ro-game-cursor: on) { * { cursor: none !important; } }</style>
                <button class="b"><img draggable="false"></button>`;
            const b = shadow.querySelector('.b'), img = shadow.querySelector('img');
            img.src = icon; img.alt = title; b.title = title + ' (drag to move)';
            b.style.left = `${Math.max(0, window.innerWidth - 74)}px`;
            b.style.top = `${110 + slot * 62}px`;
            try {
                const s = JSON.parse(localStorage.getItem(STORE + id) || 'null');
                if (s && Number.isFinite(s.x) && Number.isFinite(s.y)) { b.style.left = `${s.x}px`; b.style.top = `${s.y}px`; }
            } catch {}
            const clamp = () => {   // keep it on screen when the window is smaller than when it was saved
                const x = Math.min(Math.max(0, parseInt(b.style.left, 10) || 0), Math.max(0, window.innerWidth - 56));
                const y = Math.min(Math.max(0, parseInt(b.style.top, 10) || 0), Math.max(0, window.innerHeight - (b.offsetHeight || 60)));
                b.style.left = `${x}px`; b.style.top = `${y}px`;
            };
            let drag = null;
            b.addEventListener('pointerdown', e => {
                e.stopPropagation();
                const r = b.getBoundingClientRect();
                drag = { dx: e.clientX - r.left, dy: e.clientY - r.top, x0: e.clientX, y0: e.clientY, moved: false };
                try { b.setPointerCapture(e.pointerId); } catch {}
            });
            b.addEventListener('pointermove', e => {
                if (!drag) return;
                if (!drag.moved && Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) < 4) return;
                drag.moved = true;
                b.style.left = `${Math.min(Math.max(0, e.clientX - drag.dx), Math.max(0, window.innerWidth - 56))}px`;
                b.style.top = `${Math.min(Math.max(0, e.clientY - drag.dy), Math.max(0, window.innerHeight - (b.offsetHeight || 60)))}px`;
            });
            b.addEventListener('pointerup', e => {
                if (!drag) return;
                const moved = drag.moved; drag = null;
                try { b.releasePointerCapture(e.pointerId); } catch {}
                if (moved) { try { localStorage.setItem(STORE + id, JSON.stringify({ x: parseInt(b.style.left, 10), y: parseInt(b.style.top, 10) })); } catch {} }
                else { try { onClick(); } catch (err) { console.error(err); } }
            });
            b.addEventListener('pointercancel', () => { drag = null; });
            // a click on the button must not reach the game, or the character walks to that spot
            for (const t of ['mousedown', 'mouseup', 'click', 'dblclick', 'contextmenu', 'pointerdown', 'pointerup', 'touchstart', 'touchend', 'wheel'])
                host.addEventListener(t, e => e.stopPropagation());
            document.body.append(host);
            window.addEventListener('resize', clamp);
            return {
                setVisible(v) { b.classList.toggle('show', Boolean(v)); if (v) clamp(); },
                remove() { window.removeEventListener('resize', clamp); host.remove(); },
            };
        },
    };
}
