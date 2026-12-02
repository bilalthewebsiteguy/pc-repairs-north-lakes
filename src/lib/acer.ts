// ACER laptop page helpers (the page itself is split by brandSections() in ./brand.ts).
// Turns each "###" part into a help-desk chat: the questions the WordPress text opens with become the
// customer's bubbles ("Cracked Screen?", "Images keep flickering?" ...) and the rest of the paragraph
// becomes the technician's reply. Every word stays, in the same order - the text is only split.
import { inline } from './brand';

export interface Chat {
  ask: string[]; // HTML, one question per bubble
  reply: string[]; // HTML, one bubble per remaining paragraph
}

export async function partChat(raw: string[]): Promise<Chat> {
  const ask: string[] = [];
  const reply: string[] = [];
  for (const [i, para] of raw.entries()) {
    let rest = para.trim();
    if (i === 0) {
      // leading questions: "Missing keys? Water spill? Buttons keep popping off? It might be ..."
      let m: RegExpMatchArray | null;
      while ((m = rest.match(/^([^?.!]+\?)\s*/))) {
        ask.push(m[1].trim());
        rest = rest.slice(m[0].length);
      }
    }
    if (rest) reply.push(rest);
  }
  return { ask: await Promise.all(ask.map(inline)), reply: await Promise.all(reply.map(inline)) };
}
