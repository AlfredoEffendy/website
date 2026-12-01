// Research (research/index.html): working papers and work in progress, as on a typical faculty page:
// the job market paper's title linking to its PDF, with the abstract; then the work in progress with its
// C.V. descriptions. Text from the paper (notes/source/jmp.txt) and notes/source/cv.md. The C.V. page
// does not repeat any of this; it points here.
import { AUTHOR } from '../shell.mjs';

const PDF = 'files/when-yield-curves-invert-together.pdf';

/** Work in progress: title, the C.V.'s description (verbatim) and its note, if any, in the C.V.'s order (November 2026). */
const IN_PROGRESS = [
  ['The Inversion Clock: Global Risk and International Capital Allocation',
    'I study how yield curve inversions differ between emerging markets and advanced economies. ' +
    'When an emerging market’s curve inverts, foreign purchases of its government bonds are lower, its currency and equities weaken, and imports decline. ' +
    'In an advanced economy, it only causes the unemployment to rise. ' +
    'When several advanced economies invert together, foreign investors buy less of their bonds, and global equities, credit, and currency markets weaken.',
    'Draft coming'],
  ['Maintaining Carry Structure in Machine Learning for Predicting Carry Trade Crashes',
    'Machine learning approaches to carry trade tend to prioritize return prediction at the expense of the strategy’s structure: long high-interest-rate currencies and short low-interest-rate currencies. ' +
    'This makes it unclear whether performance gains improve the carry trade or reflect a different strategy. ' +
    'I address this issue by imposing the carry structure while machine learning models to capture carry trade crashes.'],
];

const PAPER = {
  title: 'When Yield Curves Invert Together: Currency Crash Risk',
  // The paper's abstract, verbatim (PDF p. 1; notes/source/jmp.txt).
  abstract:
    'A yield-curve inversion is a well-documented leading indicator of domestic slowdown, but a single inversion does not reveal whether the expected slowdown is country-specific or global. This distinction, however, decisively predicts the asset market response to the impending slowdown. In a portfolio of currencies, such as the carry trade, currency-specific risk might be diversified, while systematic risk is affecting every risky currency. I show that a signal constructed from clustered inversions predicts crashes in high-interest and high-beta currencies, and the carry trade. This result plays a role in giving an early warning to avoid the well-known carry trade crashes. Further conditioning on the slope shape of global yield curves refines the signal to distinguish between inversions driven by slowing growth expectations versus inflation-fighting monetary policies. The latter comes with a higher interest rates environment, which provides a higher compensation for the carry trade crash risk.',
};

export const pages = [
  {
    path: 'research/index.html',
    title: `Research · ${AUTHOR}`,
    description: `${AUTHOR}'s research: the job market paper "${PAPER.title}" and work in progress.`,
    current: 'research',
    css: ['page', 'research'],
    body: (root) => `<main id="main" class="page research">
<h1>Research</h1>
<h2>Working Papers</h2>
<article class="r-paper">
<h3><a href="${root}${PDF}" type="application/pdf">${PAPER.title}</a> <span class="r-tag">(Job Market Paper)</span></h3>
<p class="r-abstract">${PAPER.abstract}</p>
</article>
<h2>Work in Progress</h2>
${IN_PROGRESS.map(([title, description, note]) => `<article class="r-paper">
<h3>${title}${note ? ` <span class="r-tag">(${note})</span>` : ''}</h3>
<p class="r-abstract">${description}</p>
</article>`).join('\n')}
</main>`,
  },
];
