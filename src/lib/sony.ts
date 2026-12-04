// SONY laptop page helpers (/sony-laptops-common-problems/).
// The WordPress page is only one intro paragraph + "AREAS WE SERVE:" (it has no "###" parts or repair lists,
// even though the intro ends "The following are some of the SONY laptop repair services ...").
// Every word comes from the exported file - nothing is retyped:
//   - the intro is split into its first sentence (lead) and the rest, words unchanged;
//   - short phrases are quoted word for word from the intro for the hero and the "repair or replace" scale.
//     A phrase that is no longer in the text comes back as '' and is simply not shown.
import { brandSections } from './brand';
import { md } from './home';

const PHRASES = {
  slow: 'running slow',
  dead: 'not running at all',
  help: 'we can help',
  yourLaptop: 'your SONY laptop is',
  buyNew: 'buy a new SONY laptop',
  fix: 'fix or upgrade your current system',
  cost: 'a fraction of the cost of purchasing new',
} as const;
export type SonyPhrases = Record<keyof typeof PHRASES, string>;

export async function sonySections(body: string) {
  const p = await brandSections(body);
  const text = body.replace(/\s+/g, ' ');
  const q = Object.fromEntries(Object.entries(PHRASES).map(([k, v]) => [k, text.includes(v) ? v : ''])) as SonyPhrases;

  // intro: one paragraph -> lead sentence + the rest (same words, split at the first ". ")
  const top = (body.split(/^## /m)[0] ?? '').trim();
  const paras = top.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean);
  let lead = '';
  let rest: string[] = p.intro;
  if (paras.length === 1) {
    const i = paras[0].indexOf('. ');
    if (i > 0) {
      lead = await md(paras[0].slice(0, i + 1));
      rest = [await md(paras[0].slice(i + 2))];
    }
  }
  return { ...p, lead, rest, q };
}
