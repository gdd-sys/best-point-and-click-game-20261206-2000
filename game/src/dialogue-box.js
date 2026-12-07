// dialogue-box.js — the dialogue panel above the inventory strip:
// speaker name, wrapped text, and a "click to continue" hint. Clicking
// or pressing Space advances one line; the last line closes the panel.

export const DIALOGUE_BOX = { x: 190, y: 516, w: 900, h: 110 };

/** Advance the open dialogue one line; closes it on the last line. */
export function advanceDialogue(state) {
  if (!state.dialogue) return false;
  state.dialogue.index += 1;
  if (state.dialogue.index >= state.dialogue.lines.length) {
    state.dialogue = null;
    return false;
  }
  return true;
}

/** True while a conversation is on screen. */
export function dialogueOpen(state) {
  return state.dialogue !== null;
}

/** The line currently shown, or null. */
export function currentDialogueLine(state) {
  if (!state.dialogue) return null;
  return state.dialogue.lines[state.dialogue.index] ?? null;
}

export function drawDialogueBox(ctx, state) {
  const line = currentDialogueLine(state);
  if (!line) return;
  const box = DIALOGUE_BOX;
  ctx.save();
  ctx.fillStyle = 'rgba(20, 16, 32, 0.92)';
  roundRectPath(ctx, box.x, box.y, box.w, box.h, 12);
  ctx.fill();
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 2;
  ctx.stroke();
  // Speaker name on a small brass tab.
  ctx.fillStyle = '#c9a227';
  roundRectPath(ctx, box.x + 18, box.y - 14, 110, 26, 8);
  ctx.fill();
  ctx.fillStyle = '#241a33';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(line.speaker, box.x + 73, box.y - 1);
  // Wrapped dialogue text.
  ctx.fillStyle = '#f2e3c8';
  ctx.font = '17px Georgia, serif';
  ctx.textAlign = 'left';
  const wrapped = wrapText(ctx, line.text, box.w - 48);
  wrapped.slice(0, 3).forEach((textLine, i) => {
    ctx.fillText(textLine, box.x + 24, box.y + 34 + i * 24);
  });
  // Continue hint, with a blinking arrow.
  const blink = 0.5 + 0.5 * Math.sin(state.elapsed * 4);
  ctx.fillStyle = `rgba(255, 214, 106, ${blink})`;
  ctx.font = '13px Georgia, serif';
  ctx.textAlign = 'right';
  const last = state.dialogue.index === state.dialogue.lines.length - 1;
  ctx.fillText(last ? 'click to close ▾' : 'click to continue ▸', box.x + box.w - 18, box.y + box.h - 14);
  ctx.restore();
}

/** Split `text` into lines that fit `maxWidth`, word by word. */
export function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let current = '';
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (ctx.measureText(next).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
