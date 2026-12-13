// Service landing pages — each targets one search ("digital marketing agency in Coimbatore", etc.).
// Order matters: it's the order shown in the footer and in the sitemap.

export const AREAS = ['Coimbatore', 'Sulur', 'Tirupur', 'Avinashi'];
export const AREAS_TEXT = 'Coimbatore, Sulur, Tirupur and Avinashi';

export const services = [
  {
    slug: 'digital-marketing-agency-coimbatore',
    name: 'Digital Marketing',
    serviceType: 'Digital marketing',
    title: 'Digital Marketing Agency in Coimbatore | CrownX',
    description: 'Digital marketing agency in Coimbatore, Sulur, Tirupur and Avinashi. Social media, Instagram and Meta ads, reels and content — on your budget.',
    eyebrow: 'Digital Marketing Agency in Coimbatore',
    h1: ['Digital marketing,', 'on your budget.'],
    intro: 'Social media, ads and content — run by one in-house team. You set the monthly budget, we plan what it gets and deliver it.',
    points: [
      ['Social media management', 'Instagram, Facebook, YouTube and LinkedIn — planned, posted and replied to.'],
      ['Meta & Instagram ads', 'Ad creatives and campaigns that reach buyers, not just viewers.'],
      ['Reels & content', 'A steady flow of reels, posts and stories made in-house.'],
      ['Reports that make sense', 'What worked, what it cost, and where next month’s budget goes.'],
    ],
    work: ['concept', 'ai', 'car-detailing'],
  },
  {
    slug: 'personal-branding-coimbatore',
    name: 'Personal Branding',
    serviceType: 'Personal branding',
    title: 'Personal Branding Agency in Coimbatore | CrownX',
    description: 'Personal branding for founders, doctors, coaches and creators in Coimbatore, Sulur, Tirupur and Avinashi. Talking-head reels, scripts, editing and growth.',
    eyebrow: 'Personal Branding Agency in Coimbatore',
    h1: ['Your face. Your story.', 'Your brand.'],
    intro: 'For founders, doctors, coaches and creators who want to be known. We script, shoot, edit and post — you just show up and talk.',
    points: [
      ['Talking-head reels', 'Short, sharp videos that build trust before the first meeting.'],
      ['Scripts & ideas', 'We find what to say and write it so it sounds like you.'],
      ['Editing & captions', 'Tight cuts, captions and pacing that hold attention.'],
      ['Profile growth', 'Instagram, LinkedIn and YouTube — consistent, every week.'],
    ],
    work: ['talking-head', 'clinic', 'long-form'],
  },
  {
    slug: 'video-production-coimbatore',
    name: 'Video Shooting & Production',
    serviceType: 'Video production',
    title: 'Video Shooting & Production in Coimbatore | CrownX',
    description: 'Video shooting, editing and production in Coimbatore, Sulur, Tirupur and Avinashi. Reels, ad films, product, interior and cinematic shoots — on your budget.',
    eyebrow: 'Video Shooting & Production in Coimbatore',
    h1: ['We shoot it.', 'We edit it.'],
    intro: 'Reels, ad films, product shoots and brand videos — shot and edited by our team, sized to what you want to spend.',
    points: [
      ['Reel & ad shoots', 'Vertical-first shoots built for Instagram and YouTube.'],
      ['Product & space shoots', 'Interiors, cars, food and products that look their best.'],
      ['Cinematic films', 'Fashion and brand films shot and graded like cinema.'],
      ['Editing & long-form', 'From 15-second reels to full YouTube videos.'],
    ],
    work: ['interior', 'car-detailing', 'cinematic'],
  },
  {
    slug: 'branding-agency-coimbatore',
    name: 'Branding',
    serviceType: 'Branding',
    title: 'Branding Agency in Coimbatore | CrownX',
    description: 'Branding agency in Coimbatore, Sulur, Tirupur and Avinashi. Brand identity, look and feel, tone of voice and brand films — on your budget.',
    eyebrow: 'Branding Agency in Coimbatore',
    h1: ['A brand people', 'remember.'],
    intro: 'How your brand looks, sounds and shows up — everywhere. Built by the same team that makes your content.',
    points: [
      ['Brand identity', 'Look, colours and style that make you recognisable.'],
      ['Tone of voice', 'How your brand talks — online and offline.'],
      ['Brand films', 'Videos that tell people who you are in seconds.'],
      ['Consistent content', 'Every post, ad and reel looks and feels like you.'],
    ],
    work: ['concept', 'cinematic', 'interior'],
  },
];

// Longer copy for search engines and curious visitors: "about" paragraphs, who it's for, and FAQs.
// Shown on each service page below the cards (FAQs open on click, so the page stays clean).
export const details = {
  'digital-marketing-agency-coimbatore': {
    aboutTitle: 'A digital marketing agency that works like your own team',
    about: [
      'Most digital marketing agencies in Coimbatore sell fixed monthly packages — a set number of posts, a set number of reels, one price. CrownX works the other way round. You tell us your monthly budget and what you want to achieve, and we plan the digital marketing that budget can actually deliver: social media, Instagram and Facebook ads, reels, shoots and reporting.',
      'Because we work as your in-house marketing team, the same people plan, shoot, edit, post and run your ads. Nothing gets lost between a strategist, a designer and a video editor at three different companies. We serve businesses across Coimbatore, Sulur, Tirupur and Avinashi — clinics, interior designers, car detailing studios, retail, restaurants, SaaS and local service brands.',
    ],
    who: ['Local businesses that want more enquiries from Instagram and Google', 'Clinics, salons and studios that need steady content every week', 'Brands in Tirupur and Avinashi that want an agency nearby', 'Owners who are tired of fixed packages that don’t fit their needs'],
    faqs: [
      ['How much does digital marketing cost in Coimbatore with CrownX?', 'There is no fixed price. You tell us your monthly budget, and we show you exactly what it covers — how many reels, posts, shoots and how much ad spend. You approve the plan before we start.'],
      ['What is included in your digital marketing service?', 'Social media management, content planning, reels and post design, video shooting and editing, Instagram and Facebook (Meta) ads, and a simple monthly report of what worked and what it cost.'],
      ['Do you run Instagram and Facebook ads?', 'Yes. We create the ad creatives and run Meta ad campaigns aimed at enquiries and sales, not just views and likes.'],
      ['Do you work with businesses outside Coimbatore?', 'Yes. We work with brands across Coimbatore, Sulur, Tirupur and Avinashi, and with clients elsewhere in India for edit-only and online work.'],
      ['How soon will I see results?', 'Content and ads start running in the first month. Ads can bring enquiries within weeks; organic growth on Instagram usually builds over two to three months of consistent posting.'],
      ['Is there a long contract?', 'No long lock-in. We plan month by month around your budget, so you can scale up or down whenever you need.'],
    ],
  },
  'personal-branding-coimbatore': {
    aboutTitle: 'Personal branding in Coimbatore — without the hassle',
    about: [
      'Personal branding means people know who you are, what you stand for and why they should trust you — before they ever meet you. For doctors, founders, coaches, consultants and creators, a strong personal brand on Instagram, LinkedIn and YouTube brings in clients, partnerships and opportunities.',
      'CrownX handles your personal branding end to end. We find what you should talk about, write scripts that sound like you, shoot talking-head videos, edit them with captions and tight pacing, and post them consistently. You just show up and talk. Like everything we do, it’s built around your budget — no fixed packages.',
    ],
    who: ['Doctors and clinic owners building patient trust', 'Founders and business owners who want to be the face of their brand', 'Coaches, consultants and trainers growing a following', 'Creators turning an audience into a business'],
    faqs: [
      ['What is a personal branding agency?', 'A personal branding agency helps you build a public image around yourself rather than only your company — through content like talking-head videos, posts and a consistent online presence on Instagram, LinkedIn and YouTube.'],
      ['How much does personal branding cost in Coimbatore?', 'You set the budget. We then show you exactly how many videos, shoot days and posts it covers each month, and you approve the plan before we start.'],
      ['I’m not comfortable on camera. Can you still help?', 'Yes — most of our clients start that way. We give you the script, direct you during the shoot and fix everything in the edit, so you look and sound confident.'],
      ['Which platforms do you build personal brands on?', 'Mainly Instagram, LinkedIn and YouTube. We cut each video for the platform — short reels for Instagram and Shorts, longer pieces for YouTube and LinkedIn.'],
      ['How long does it take to build a personal brand?', 'Consistency matters most. Most people see real recognition and enquiries after two to three months of posting every week.'],
      ['Do you work with doctors and clinics?', 'Yes. We have made doctor-led explainers for skin and hair clinics on topics like acne, laser hair removal and skin aging — you can see them on our Work page.'],
    ],
  },
  'video-production-coimbatore': {
    aboutTitle: 'Video shooting and editing in Coimbatore, sized to your budget',
    about: [
      'CrownX is a video production team in Coimbatore that shoots and edits reels, ad films, product videos, interior walkthroughs, car detailing videos and cinematic brand films. We shoot vertical-first for Instagram and YouTube Shorts, and edit long-form videos for YouTube.',
      'You don’t pick from a rate card. You tell us your budget and what you need, and we plan the shoot days, crew and edits that fit it. We shoot across Coimbatore, Sulur, Tirupur and Avinashi, and edit everything in-house.',
    ],
    who: ['Interior designers who need walkthrough and reveal videos', 'Car detailing studios and showrooms', 'Fashion, saree and product brands that want cinematic films', 'Businesses that need regular reels without hiring a video team'],
    faqs: [
      ['How much does video shooting cost in Coimbatore?', 'It depends on what you need — number of videos, shoot days and editing. Tell us your budget and we’ll show you exactly what it covers before we shoot.'],
      ['Do you only shoot, or also edit?', 'Both. We shoot, edit, colour grade, add captions and music, and deliver files ready to post. We also take edit-only work if you already have footage.'],
      ['What kind of videos do you make?', 'Instagram reels, ad films, product and interior shoots, car detailing videos, cinematic fashion films, talking-head videos and long-form YouTube videos.'],
      ['Do you travel to Tirupur and Avinashi for shoots?', 'Yes. We shoot across Coimbatore, Sulur, Tirupur and Avinashi.'],
      ['How long does editing take?', 'Reels are usually delivered within a few days of the shoot. Longer films and YouTube videos take a little longer depending on the edit.'],
      ['Can I see your previous work?', 'Yes — our Work page has 66 videos across interiors, cars, clinics, AI videos, cinematic films and long-form content.'],
    ],
  },
  'branding-agency-coimbatore': {
    aboutTitle: 'A branding agency that also makes your content',
    about: [
      'Branding is how your business looks, sounds and makes people feel — your visual style, colours, tone of voice and the stories you tell. A clear brand makes every post, ad and video instantly recognisable as yours.',
      'CrownX is a branding agency in Coimbatore that builds your brand and then keeps it consistent, because the same in-house team also makes your content. No handing a brand guide to another agency and hoping they follow it. As always, you set the budget and we plan what it can do.',
    ],
    who: ['New businesses that need a look and voice from day one', 'Established brands that feel outdated or inconsistent online', 'Businesses in Coimbatore, Tirupur and nearby that want one team for brand and content', 'Founders who want their brand and personal brand to work together'],
    faqs: [
      ['What does a branding agency do?', 'A branding agency defines how your business looks and communicates — visual identity, colours, style, tone of voice and brand story — and makes sure it’s used consistently everywhere.'],
      ['How much does branding cost in Coimbatore?', 'There’s no fixed package. Share your budget and what you need, and we’ll show you exactly what we can deliver for it.'],
      ['Do you also make content after branding?', 'Yes — that’s the advantage. The same team that builds your brand makes your reels, posts, ads and brand films, so everything stays consistent.'],
      ['Do you make brand films?', 'Yes. We shoot short brand films and cinematic videos that show who you are in seconds.'],
      ['Can you rebrand an existing business?', 'Yes. We look at what’s working, keep what customers already recognise, and refresh the rest.'],
      ['Which areas do you serve?', 'Coimbatore, Sulur, Tirupur and Avinashi, plus online work for clients across India.'],
    ],
  },
};
