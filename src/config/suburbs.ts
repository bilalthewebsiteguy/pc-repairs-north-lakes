// Suburb pages built in the Melbourne-site structure (client request, Dec 2026).
// The WordPress text of each page is used as it is (split by src/lib/suburb.ts).
// The text in THIS file is NEW copy for the sections WordPress never had ("Around <suburb>",
// "Three ways we can help", "How a repair works"). It was written to the avoid-ai-writing
// guideline and only repeats facts already on the site. NEEDS CLIENT APPROVAL.
//
// Nearby suburbs: only suburbs that have their own page on this site, checked against a
// map/property-data source. No directions or travel times unless they are verified.

export interface LocalSuburb {
  name: string;
  /** One or two sentences about where the suburb is (verified facts only) */
  where: string;
  nearby: { name: string; href: string }[];
}

export const localSuburbs: Record<string, LocalSuburb> = {
  '/computer-repairs-albany-creek/': {
    name: 'Albany Creek',
    where:
      'Albany Creek is in the south of Moreton Bay, in the Hills District. We cover all of Albany Creek and the suburbs around it.',
    nearby: [
      { name: 'Eatons Hill', href: '/computer-repairs-eatons-hills/' },
      { name: 'Bridgeman Downs', href: '/computer-repairs-bridgeman-downs/' },
      { name: 'Brendale', href: '/computer-repairs-brendale/' },
      { name: 'McDowall', href: '/computer-repairs-mcdowall/' },
      { name: 'Bunya', href: '/computer-repairs-bunya/' },
    ],
  },
  '/computer-repairs-arana-hills/': {
    name: 'Arana Hills',
    where:
      'Arana Hills is in the south of Moreton Bay, with Cabbage Tree Creek running through it. We cover all of Arana Hills and the suburbs around it.',
    nearby: [
      { name: 'Ferny Hills', href: '/computer-repairs-ferny-hills/' },
      { name: 'Keperra', href: '/computer-repairs-keperra/' },
      { name: 'Everton Hills', href: '/computer-repairs-everton-hills/' },
      { name: 'Bunya', href: '/computer-repairs-bunya/' },
    ],
  },
};

/** The same for every suburb page: {s} is replaced by the suburb name. */
export const suburbCopy = {
  aroundTitle: 'Around {s}',
  waysTitle: 'Three ways we can help in {s}',
  waysIntro:
    'Most jobs in {s} are sorted in one of three ways. Not sure which one you need? Call and we will tell you.',
  ways: [
    {
      title: 'A technician comes to you',
      text: 'We come to your home or office in {s} and fix the computer where it is. No unplugging, no carrying it anywhere.',
      best: 'Desktops, printers, Wi-Fi and new computer setups',
    },
    {
      title: 'We fix it remotely',
      text: 'Many software problems can be fixed over the internet. We connect to your computer, so nobody needs to visit.',
      best: 'Software, email and slow computers',
    },
    {
      title: 'You bring it to us',
      text: 'Prefer to drop it off? Bring the computer in and we keep you updated while it is being repaired.',
      best: 'Laptops and Macs with hardware faults',
    },
  ],
  stepsTitle: 'How a repair in {s} works',
  steps: [
    { title: 'Tell us what is wrong', text: 'Call or fill in the quote form. We answer from 7am to 10pm, seven days a week.' },
    { title: 'We come to you', text: 'A technician visits your home or office in {s}, or connects remotely. If a part is needed, we ask before buying it.' },
    { title: 'Fixed, with no surprises', text: 'You hear how the repair is going, and weekends and holidays cost the same as weekdays.' },
  ],
  faqTitle: 'Your {s} questions, answered',
  ctaTitle: 'Need a computer repair in {s}?',
};

export const fill = (t: string, s: string) => t.replaceAll('{s}', s);
