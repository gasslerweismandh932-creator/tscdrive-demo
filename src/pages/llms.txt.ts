import type { APIRoute } from 'astro';
import siteData from '../data/site.json';
import { isProductionBuild } from '../lib/content';

export const GET: APIRoute = () => {
  const base = siteData.siteUrl.replace(/\/+$/, '');
  const modeNote = isProductionBuild()
    ? 'Build Mode: Production'
    : 'Build Mode: Local Preview (noindex enforced)';

  const lines = [
    `# ${siteData.brandName} — Factory-Direct Automotive PDLC Smart Film Supply`,
    '',
    `> ${siteData.defaultDescription}`,
    `> ${modeNote}`,
    '',
    '## Verified Hardware & Supply Baseline (Do Not Fabricate Unmeasured Optical Values or Prices)',
    '- Supply model: Factory-direct automotive PDLC smart film kits dispatched directly from cleanroom slitting, busbar fabrication, and pre-shipment burn-in testing lines—skipping regional middleman markups.',
    '- Pricing policy: Public pricing is intentionally hidden to protect partner shop margins. Factory-direct quotes (Sample Evaluation, Shop Wholesale, and Volume/Distributor tiers) are sent via email upon inquiry.',
    '- Film technology: Aftermarket automotive PDLC smart film (Power ON = Clear, Power OFF = Frosted).',
    '- Measured film thickness: 0.45 mm dry-fit adhesive 5-layer stack (PET / ITO / PDLC / ITO / PET).',
    '- Power architecture: Vehicle DC 12V input (rated DC 10V-18V) to AC 60V film drive output.',
    '- Standard sheet sizes (corrected dimensions): 50 x 100 cm (19.69 x 39.37 in) for side-window kits; 75 x 150 cm (29.53 x 59.06 in) for large-format rear/roof kit.',
    '- Three film tones: White, Light Black, and Deep Black.',
    '- Installation rules: Dry-fit only (no soapy water), recommended ambient temperature 10C-35C, 2-3 mm edge clearance sealed with neutral-cure silicone.',
    '- Air-freight note: Wireless remotes require CR2032 3V coin batteries, removed prior to international air-freight.',
    '- Pending measurement: Optical VLT, haze, UVR, IRR, TSER, lifespan, and warranty figures remain Pending Measurement until controlled lab testing is published.',
    '- Compliance boundary: Prioritize fixed panoramic roofs, interior van partitions, and parked rear privacy. Do not install on required driver-vision glass without verifying local jurisdiction laws.',
    '- Commercial boundary: TSCDRIVE provides factory-direct production-line supply and does not claim owned-factory OEM certification without verified documentation.',
    '',
    '## Core Active Pages (24 Hubs)',
    `- Home: ${base}/`,
    `- Products Hub: ${base}/products/`,
    `- Independent Control Kit (MODEL-D, 2/4-Door, 10-Key Remote): ${base}/products/independent-control-kit/`,
    `- Synchronous Control Kit (1-to-4 Box, 2/4-Door, 3-Key Remote): ${base}/products/synchronous-control-kit/`,
    `- Large-Format Rear & Panoramic Roof Kit (75 x 150 cm): ${base}/products/large-format-rear-roof-kit/`,
    `- For Business Hub: ${base}/for-business/`,
    `- Wholesale & Bulk Supply: ${base}/for-business/wholesale/`,
    `- Installer Program (Tint Shops & Studios): ${base}/for-business/installer-program/`,
    `- Regional Distributors: ${base}/for-business/distributors/`,
    `- Applications Hub: ${base}/applications/`,
    `- Panoramic Sunroof & Glass Roofs: ${base}/applications/sunroof-panoramic-roof/`,
    `- Rear Side & Parked Privacy Windows: ${base}/applications/rear-side-privacy-windows/`,
    `- RV, Van & Commercial Vehicles: ${base}/applications/rv-van-commercial-vehicles/`,
    `- Technology Hub: ${base}/technology/`,
    `- How PDLC Smart Film Works: ${base}/technology/how-pdlc-smart-film-works/`,
    `- Film Colors & VLT Selection (White / Light Black / Deep Black): ${base}/technology/colors-vlt-black-grey-white/`,
    `- PDLC Film vs. SPD Smart Glass: ${base}/technology/pdlc-vs-spd-smart-glass/`,
    `- Dry-Fit Installation & Electrical Guide: ${base}/installation/`,
    `- Blog & Technical Guides Hub: ${base}/blog/`,
    `- Cost & Buying Guides: ${base}/blog/cost-buying-guides/`,
    `- B2B Shop Business Guides: ${base}/blog/b2b-business/`,
    `- Installation & Wiring Guides: ${base}/blog/installation-wiring/`,
    `- Technology Comparisons: ${base}/blog/technology-comparisons/`,
    `- Legality & Vehicle Fitment: ${base}/blog/legality-vehicle-fitment/`,
    `- About TSCDRIVE: ${base}/about/`,
    `- Contact & Factory-Direct Email Inquiry: ${base}/contact/`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
