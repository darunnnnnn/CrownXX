// Every video from the "CrownX Portfolio" Google Drive folder.
// Each item is a Drive file id; the site plays it through Drive's embed player.
// To add a video: share it as "Anyone with the link", then add { id, title } to a category.

export const DRIVE_FOLDER = 'https://drive.google.com/drive/folders/1OW-YXivtVUVIQfNDzq_LsYuBmSthDNIl';

export const thumb = (id, w = 800) => `https://drive.google.com/thumbnail?id=${id}&sz=w${w}`;
export const embed = (id) => `https://drive.google.com/file/d/${id}/preview`;

export const categories = [
  {
    slug: 'car-detailing',
    name: 'Car Detailing',
    blurb: 'Showroom-finish reels for detailing studios — every car its own little film.',
    format: 'vertical',
    items: [
      { id: '1wG4ZH6zEY-UQ-28lIbfKQ-Q9jdR1vpXi', title: 'Audi S5' },
      { id: '1enmgtLzstKHAWRLaW0OK0JDdrrjQSgXe', title: 'Austin' },
      { id: '1l-L--Qwb6bUsHwoPjNEeGLIgg1aTLylR', title: 'Mercedes-Benz' },
      { id: '189UU_HMkpeY9IhxCtzRMcXvUw2fA7kdk', title: 'BMW — final cut' },
      { id: '18UpR0wh2T8iBzDAcD6fEyg4CKIzu46M6', title: 'BMW Q3' },
      { id: '1Ry7Unnnsg01rkEbtaN6Eimuiifc53xUK', title: 'BMW' },
      { id: '1E7kZx3J2eoESuOUvy7pKugVbbShlM9Sv', title: 'Chevrolet' },
      { id: '1UM-8rmXxKx_TrTn1hO7TPeUv3uOBVPKQ', title: 'Chevy' },
      { id: '18K4GFdF9HUGFJ6jXGfQENPRdYO4Y7OIp', title: 'Jaguar' },
      { id: '1YB51w4Hf51hM6a56Fx2CumwdYNvxUuOf', title: 'Lancer' },
      { id: '1A1tbj-rYHE4x-k1qwltqsOsG1AUBgA9w', title: 'Porsche Macan' },
      { id: '1hcFUIDCxH7CIbd6VG6ykK0Q4g1a9zMxr', title: 'Volvo' },
      { id: '1AUEQZxmnRD7oYzT4Xvth8T-7qmYiBFHY', title: 'Volvo — wash' },
    ],
  },
  {
    slug: 'clinic',
    name: 'Clinic Talking Head',
    blurb: 'Doctor-led explainers for skin and hair clinics that build trust before the first visit.',
    format: 'vertical',
    items: [
      { id: '1riGVoE9dqIZQghKaRnZO46z7sk0I59K5', title: 'Body acne' },
      { id: '1HGULmH5xQFVxAtbu8mnEh6_yO5AavR1k', title: 'Avoiding dairy for clearer skin' },
      { id: '13g4PA4fA5fOCauh8cMU5fp_EYvUY34oa', title: 'Skin enhancement' },
      { id: '1aWKaE4mKy480wBVPG_-kDnYZwTwP4VxA', title: 'Glutathione' },
      { id: '1Qp_1SK8VV2qEmg1RXm7FAIN5AgktcdrE', title: 'Healthy hair habits' },
      { id: '1QKGVr28nYJjJhDfKbEZuWiQ6U2OfbqAv', title: 'How stress affects your skin' },
      { id: '1GfSgOG5dc7z0VaQc_MGMSdWJu-6xDBC-', title: 'Laser hair removal' },
      { id: '13LTOr1gosgGkLF4ieZBlZ2q0L-9zbhrN', title: 'Lip pigmentation' },
      { id: '1J5aOkTTVGZwApZBRVCj2-dTdwtYVfRLH', title: 'Skin aging' },
      { id: '11nQUXMfVKNFl0QcxW5eL49JBaGZbYwFY', title: 'Choosing skin products' },
      { id: '136Q26DspXYC3-PSy8Wd7SBZTx5KsVVA2', title: 'Skin reel' },
      { id: '1rfmau1HPcwrx8ZzPOux4KRHPbeHmr6MI', title: 'Clinic reel 01' },
      { id: '1BltavZqw8UHlf6K4jaVYWxuLhdMFPyGL', title: 'Clinic reel 02' },
      { id: '1s6YFrbVQOrXjGen_OIt6DZgLlm0ggWAI', title: 'YAG laser' },
    ],
  },
  {
    slug: 'talking-head',
    name: 'Talking Head',
    blurb: 'Founder and creator talking-head edits — tight cuts, captions and pacing that hold attention.',
    format: 'vertical',
    items: [
      { id: '12W3fslBes_fzgYtOR87QZj1siNxf4QkP', title: 'Creator edit 01' },
      { id: '1EPJyujqEno0OSZmnNJGq7iEwS9BYEvVH', title: 'Day 01' },
      { id: '1iv_Tz3QYCsOLTeEjlUxMgqOjs1h4BeHz', title: 'Day 02' },
      { id: '1N6DcJjMKwU7d4W9VPxqyReQ7zUY4VcYF', title: 'Creator edit 02' },
      { id: '1BLBKDJt0xDcVqFiN2KiEOnjSW9SEADp2', title: 'Creator edit 03' },
      { id: '1JOrc1r7womqpxFTbO5ILCvWaM1kQOASG', title: 'Creator edit 04' },
      { id: '16nRAFE2HtwmydH74HX3afoHPlThyb5sv', title: 'Xbox' },
    ],
  },
  {
    slug: 'interior',
    name: 'Interior Design',
    blurb: 'Walkthroughs and reveals that let a space sell itself.',
    format: 'vertical',
    items: [
      { id: '1aV7IRKCpuv7dwuQI6wKGBxN2ZT58sULN', title: 'Interior 01' },
      { id: '1Qwkgu4i1SQbVEPa51Sgr3DIXJvcAvnhw', title: 'Interior 02' },
      { id: '1GpFYSVPiLSpANc1WfanvOQod6cBTSDO-', title: 'Interior 03' },
      { id: '1jgqVd8_npEeoanxoLVjstuoU7s6pa-La', title: 'Interior 04' },
      { id: '1sgMuPbUdJWQbXKhaJkhWDT6x8wg6Ibou', title: 'Interior 05' },
      { id: '1GhFEKf-jsob_sYs-LvyTQydC3s0loWeP', title: 'Interior 06' },
      { id: '1plxLXAcxsWJKR8zhuKUADjMjoK7PNAHW', title: 'Interior 07' },
    ],
  },
  {
    slug: 'ai',
    name: 'AI Videos',
    blurb: 'AI-generated creatives — big ideas without a big production budget.',
    format: 'vertical',
    items: [
      { id: '1Qp4vKWX0cfogWFX7q19bQNSY8UGlVDSn', title: 'AI video 01' },
      { id: '1q-rU1o8r3b02ojqwsm9k3Hl3-1CXQPlR', title: 'AI video 02' },
      { id: '18v018Mq7kyLEa3KFsRFeD2ytQnuiXvYh', title: 'AI video 03' },
      { id: '1bxzAGuY9WdQQALT0cVrKQmy0X1uHCcz5', title: 'AI video 04' },
      { id: '1aPQ7B39TAE_xosB0Y8bM71wkBaStUccU', title: 'AI video 05' },
      { id: '1LKOE0blX92juaHv6aBHUljK2ZZRcKcEC', title: 'AI video 06' },
      { id: '1HWmWDNoVH-Vz9a2icZfBqER5Vli35wBi', title: 'AI video 07' },
      { id: '1HoT0xCeP6QaYmYsqmma8ollnFkdYNz_q', title: 'AI video 08' },
      { id: '1116MxmMRdBEG4z3SnMtM6E_f6Qz3BtlU', title: 'AI video 09' },
      { id: '1hhq4NwmJ2YiYNVarRYRtrr7RF1OpcLcg', title: 'AI video 10' },
    ],
  },
  {
    slug: 'concept',
    name: 'Concept Oriented',
    blurb: 'Idea-first ads built around one sharp concept.',
    format: 'vertical',
    items: [
      { id: '1hekOGTh1vloKW6Kjlccm07wA_LPT2XQz', title: 'Concept 01' },
      { id: '17L6c6ZKA_1BbGIV9XoQP-BsvqZYmQL9C', title: 'Concept 02' },
      { id: '1zEA_ITVgrETWpYeATkdWXF_3TS_v0_He', title: 'Concept 03' },
      { id: '1Zpc-s0MV0DTsJHUSk-BMRdMVllJJ20SH', title: 'Concept 04' },
    ],
  },
  {
    slug: 'cinematic',
    name: 'Cinematic',
    blurb: 'Fashion and product films shot and graded like cinema.',
    format: 'vertical',
    items: [
      { id: '1Sx53Pe6jXlM2mFX1jHbxlGvMzv-cHYQA', title: 'Blue saree' },
      { id: '1vutzdoDi9d7axiqKxxCky0MHvdkM7Y9H', title: 'White saree' },
    ],
  },
  {
    slug: 'long-form',
    name: 'Long-Form Content',
    blurb: 'YouTube video essays — research, script, edit and packaging.',
    format: 'wide',
    items: [
      { id: '1ptmtBBJm7hAH69zLqvNLAKGNCCTRkxli', title: 'Can Marathon kill Battlefield 6?' },
      { id: '1dTe81vThssfk2oS_b7n4tGG3PuCPmqgh', title: 'Disney vs Nintendo' },
      { id: '1V69R2cpcyup23bi5gllkAyIcPtgjv1Wb', title: 'The console war is dead. What happens next?' },
      { id: '1xs_p3WV5fekG4JfEdzmE1fdi2Zao1CxC', title: 'The global war for the future of gaming' },
      { id: '1Nxh13aAhkBBU7Uf_yV20HdKNxO3V_q02', title: 'The Microsoft gaming strategy explained' },
      { id: '1DuWRdLlvGWNQ0Iw70AZMdSvwtCSKJ_Ro', title: 'Forza vs Bond vs Batman' },
      { id: '12I5B5fE_wGIFHeU24M-WklcnY7QRghdW', title: 'Why Epic Games lost the industry war' },
      { id: '16VhRzxQFKDjMTrMPUAKQaeZloEQ5a5PF', title: "Why most 'hyped' games are destined to fail" },
    ],
  },
  {
    slug: 'saas',
    name: 'SaaS Explainer',
    blurb: 'Product explainers that make software make sense.',
    format: 'wide',
    items: [{ id: '1YUxU06BLWttP4s-x0CBgDrsKXrXPHL0i', title: 'SaaS explainer' }],
  },
];

export const totalVideos = categories.reduce((n, c) => n + c.items.length, 0);
