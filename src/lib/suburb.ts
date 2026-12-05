// Splits a suburb page (src/content/pages/computer-repairs-<suburb>.md) for the Melbourne-structure
// suburb template. The suburb pages were made from the same WordPress layout as North Lakes, so the
// North Lakes splitter does the work; this adds the suburb name, postcode and FAQ questions.
// Every page word still comes from the exported file.
import { northLakesSections } from './northlakes';
import { faqQuestions } from '../config/faq';
import { fill, localSuburbs, suburbCopy } from '../config/suburbs';

export async function suburbSections(body: string, path: string) {
  // WordPress had "**Albany Creek****.**" (empty bold), which shows stray asterisks; same words without it
  const p = await northLakesSections(body.replaceAll('****', ''));
  const local = localSuburbs[path];
  // "Computer Services and Mobile Computer Technicians Albany Creek, QLD, 4035"
  const postcode = p.tagline.match(/(\d{4})\s*$/)?.[1] ?? '';
  const name = local?.name ?? p.tagline.match(/Technicians\s+(.+?),/)?.[1] ?? '';

  // The shared FAQ questions mention North Lakes; on a suburb page they name that suburb
  const questions = faqQuestions.map((q) => q.replace('North Lakes', name));

  // New Melbourne-structure copy (src/config/suburbs.ts) with {s} replaced by the suburb name
  const copy = Object.fromEntries(
    Object.entries(suburbCopy).map(([k, v]) => [
      k,
      typeof v === 'string'
        ? fill(v, name)
        : (v as Record<string, string>[]).map((o) => Object.fromEntries(Object.entries(o).map(([kk, vv]) => [kk, fill(vv, name)]))),
    ]),
  ) as unknown as typeof suburbCopy;

  return { ...p, name, postcode, questions, local, copy };
}
