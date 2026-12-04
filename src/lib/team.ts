// Meet The Team page helpers (/meet-the-team/). Every word comes from the exported file - nothing is retyped.
//
// WordPress structure:
//   ## Meet The Team                      (same words as the page title = the hero H1, so not repeated)
//   ## [Robert Krajnyk](/)                (heading linked to the homepage on WordPress - href kept as is)
//   bio paragraph (bold bits kept)
//   ## Hamid Sharif
//   Team Member
//
// Short phrases are also quoted word for word from the text for the hero and the "Then / Now" slider.
// A phrase that is no longer in the text comes back as '' and is simply not shown.
import { slug } from 'github-slugger';
import { md } from './home';

export interface TeamMember {
  name: string;
  id: string; // same id Astro would give the heading
  href?: string; // the heading's WordPress link, unchanged
  initials: string;
  photo?: string; // only real photos (public/images); never a made-up one
  paras: string[]; // HTML
  plain: string; // plain text of the paragraphs
}

// real photos we have locally
const PHOTOS: Record<string, string> = { 'robert krajnyk': '/images/robert.png' };

const PHRASES = {
  // hero
  tech: 'plenty of experience as a computer hardware and software technician',
  area: 'the greater Brisbane area',
  // then
  age: 'age of 17 years old',
  helpdesk: 'help desk operator fixing peoples problems over the phone',
  youngest: 'one of the youngest employees for IBM in Australia',
  largest: 'the largest IT company in the world (IBM)',
  // now
  runs: 'runs and own’s several computer repair websites in the greater Brisbane area',
  carried: 'the skills and knowledge he has learnt in this field has carried over into his own business',
} as const;
export type TeamPhrases = Record<keyof typeof PHRASES, string>;

const paragraphs = (s: string) =>
  s
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

export async function teamSections(body: string, pageTitle: string) {
  const chunks = body.split(/^## /m).slice(1);
  let title = '';
  const members: TeamMember[] = [];
  const extra: string[] = []; // any text under the "Meet The Team" heading (none today; never dropped)

  for (const c of chunks) {
    const nl = c.indexOf('\n');
    const head = (nl < 0 ? c : c.slice(0, nl)).trim();
    const rest = paragraphs(nl < 0 ? '' : c.slice(nl + 1));
    const link = head.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    const name = (link ? link[1] : head).replace(/\*\*/g, '').trim();

    // the first heading repeats the page title (the H1) - keep its words in the H1 only
    if (!title && !members.length && name.toLowerCase() === pageTitle.toLowerCase()) {
      title = name;
      extra.push(...(await Promise.all(rest.map(md))));
      continue;
    }
    members.push({
      name,
      id: slug(name),
      href: link?.[2],
      initials: name
        .split(/\s+/)
        .map((w) => w[0])
        .join('')
        .slice(0, 2)
        .toUpperCase(),
      photo: PHOTOS[name.toLowerCase()],
      paras: await Promise.all(rest.map(md)),
      plain: rest.join(' ').replace(/\*\*/g, '').replace(/\s+/g, ' '),
    });
  }

  const text = body.replace(/\*\*/g, '').replace(/\s+/g, ' ');
  const q = Object.fromEntries(Object.entries(PHRASES).map(([k, v]) => [k, text.includes(v) ? v : ''])) as TeamPhrases;
  return { title, extra, members, q };
}
