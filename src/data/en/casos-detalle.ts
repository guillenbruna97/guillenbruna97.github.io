import { DETALLES, type DetalleCaso } from '../casos-detalle';

// Contenido de cada caso en inglés (2026-10-25). Imágenes, logos, vídeos y
// números de las comparativas salen del caso español; aquí solo van textos.
// Los casos los cuenta Guillén en primera persona, como en español.
type Textos = Pick<DetalleCaso, 'empresa' | 'cifras' | 'reto' | 'fases' | 'resultado' | 'videoAlt' | 'videoPie' | 'faqs'> & {
  antesDespues?: { antesAlt: string; despuesAlt: string; texto: string };
  comparativas?: string[];
  destacado?: { titulo: string; texto: string; imagenAlt?: string; galeria?: string[]; video?: string };
};

const EN: Record<string, Textos> = {
  'zebra-ventures': {
    empresa: 'A digital transformation company that brings artificial intelligence to SMEs.',
    cifras: [
      { valor: '2', etiqueta: 'business lines, each with its own message, brand and funnel' },
      { valor: '1', etiqueta: 'company event with a study on AI in Spanish SMEs' },
    ],
    reto: [
      'When I joined Zebra AI Transformation Company, its brand and its message in the market were not consolidated. There was a product and a clear ambition, but no precise definition of what Zebra did, for whom, and why its offer mattered.',
      'The challenge was not to run more marketing actions. We had to decide what Zebra stood for in the market, which type of customer it was really aimed at and how to communicate that value unmistakably. Without that foundation, any investment in communication would be less effective.',
    ],
    fases: [
      { titulo: 'Ideal customer and message diagnosis', texto: 'The first step was diagnosing Zebra’s real ideal customer profile, before touching any element of communication or design. Once it was clear who we served best, we rewrote the brand’s core message so it spoke directly to that audience’s needs.' },
      { titulo: 'Brand, website and channels', texto: 'With the message defined, we tackled the brand’s presence: a complete website redesign and a consistent image across every channel. A content strategy aimed at attracting that ideal customer, and a conversion funnel connecting brand visibility with the sales process.' },
      { titulo: 'A second business line from scratch', texto: 'I then led the launch of a second business line focused on artificial intelligence products. We defined a <strong>specific ideal customer</strong> for this offer, created its sales message, designed the sales process and its own funnel, and implemented an automated conversion system that works alongside the sales team.' },
      { titulo: 'Spain Innovation Summit', texto: 'To strengthen brand recognition and position Zebra as a reference, we organised the company’s own event, the Spain Innovation Summit. There we presented a <strong>study on the state of artificial intelligence in Spanish SMEs</strong> and a practical adoption guide adapted to each company’s level of digital maturity.' },
    ],
    resultado: 'Today Zebra AI Transformation Company operates with <strong>two distinct business lines</strong>. Each has its own message, brand identity and conversion systems: a clear structure on which to keep growing.',
    destacado: {
      titulo: 'Spain Innovation Summit',
      texto: 'Zebra’s own event, where the study on the state of artificial intelligence in Spanish SMEs and a practical adoption guide were presented.',
      imagenAlt: 'The Zebra AI Transformation Company team at the Spain Innovation Summit',
    },
  },
  'web-integra': {
    empresa: 'A consultancy that supports family businesses in decisions such as succession, a sale or bringing in a partner.',
    cifras: [
      { valor: '4', etiqueta: 'service areas for a single customer, the family business' },
      { valor: '6', etiqueta: 'questions to recommend where to start' },
      { valor: '14', etiqueta: 'self-assessments, one per service' },
    ],
    videoAlt: 'A tour of the Integra website. It shows the homepage, services, case studies, blog and the recommender, which ends up suggesting a succession plan.',
    videoPie: 'From the homepage to the recommender, which asks six questions and suggests a service.',
    reto: [
      'The previous website, also built by Guillén, opened with “Corporate and marketing consultancy”. Integra has gradually focused on family businesses, and that homepage no longer explained it.',
      'People who look for Integra tend to own a company and have something on the table. An undecided succession, an investor who has called, a partner who wants out. They often don’t know which service they need, and the website had to help them work it out before asking for a first meeting.',
    ],
    fases: [
      { titulo: 'A clear target customer', texto: 'We removed the marketing and design services and organised the rest into four areas. The homepage lists <strong>seven situations</strong> that lead an owner to ask for a first meeting, told in the first person, and each one links to the service that solves it.' },
      { titulo: 'SEO, GEO and AEO on every page', texto: 'Each service has its own page and answers what an owner asks, for example when to start preparing the succession. It is written for people searching on Google (SEO), for AI assistants that cite sources (GEO) and for search engines that answer directly (AEO). We also rewrote articles the blog already had. It is the same work we do in <a href="/en/services/seo-geo/">SEO and GEO</a>.' },
      { titulo: 'Contacts that arrive with context', texto: 'The recommender points visitors to a service and the self-assessments give them a score on the spot. Anyone who wants to talk leaves their details, and Integra receives them together with the answers. In the recommender, that includes the <strong>size of the company and the timeline</strong> they have in mind.' },
      { titulo: 'Measurement', texto: 'Analytics records how many people start, finish and submit each questionnaire, provided they accept cookies. We will use that data to decide which questions and pages to change.' },
    ],
    antesDespues: {
      antesAlt: 'Services page of Integra’s previous website, with seven corporate services shown as cards',
      despuesAlt: 'Services page of Integra’s new website, organised by area with a description of each service',
      texto: 'The services page. Before, you had to open each card to understand it. Now each area shows its services and what they are for.',
    },
    resultado: 'The website has been live since October 2026 and we are still working on it with Integra. Measurement started in December, so we are not giving contact figures yet.',
    faqs: [
      { question: 'How do you adapt a website to its target customer?', answer: 'You start from the situations in which that customer looks for help and organise the website around them. Integra’s has seven, from an investor who calls out of the blue to a partner who wants out, and each one leads to its service. Whatever that customer is not looking for is removed, as we did with marketing and design.' },
      { question: 'What is a service recommender on a website?', answer: 'It is a short questionnaire that tells visitors which service to start with, based on their answers. Integra’s has six questions, including what worries them, the company’s turnover and when they want it solved. If they leave their details, the consultancy also receives the answers and can prepare the call better.' },
      { question: 'Can you rebuild a website without losing its rankings?', answer: 'The risk drops a lot if page addresses are kept and any that change are redirected to their equivalent. On Integra’s website we kept the addresses Google already knew and set a permanent redirect on the ones that changed. We then checked in Search Console how Google was processing them.' },
    ],
  },
  'meta-ads-tienda-joyeria': {
    empresa: 'A customisable jewellery brand that sells online. We describe the work without giving its name.',
    cifras: [
      { valor: '3', etiqueta: 'promotion calendars, for December, January and April' },
      { valor: '9 to 4', etiqueta: 'items in the shop menu, in our proposal' },
    ],
    reto: [
      'The brand wanted to sell more. It had already run ads, but didn’t really understand how they were targeted or where the money was going.',
      'We started in December, with Christmas on top of us and the sales right after. The product is necklaces that each person puts together to their taste, and a video explains that far better than a product page.',
    ],
    fases: [
      { titulo: 'First, the plan', texto: 'We kept ad spend separate from the cost of managing it, so the brand always knew what it was investing in. <strong>Engagement</strong> campaigns would run every month. <strong>Lead</strong> campaigns were saved for the sales, Black Friday, Christmas or Valentine’s Day.' },
      { titulo: 'Who should see the ad', texto: '<strong>Meta Ads targeting</strong> was what the brand found hardest. We worked on it so the ads reached people who were already interested in this kind of jewellery.' },
      { titulo: 'Videos from the brand’s own profile', texto: 'Organic videos worked best, and the budget went to reels, where the product looks its best. In January, almost two thirds went to the sales one and the rest to one about a necklace.' },
      { titulo: 'The shop the ad leads to', texto: 'The menu had nine separate categories. We proposed cutting them to four, with customisation in its own section, and adding a page about who is behind the brand. We check the same things when we run a company’s <a href="/en/services/online-advertising/">online advertising</a>.' },
    ],
    resultado: 'Shop traffic and the conversion rate went up, because the ads were reaching people who were interested. The brand got much closer to its ideal customer and began to read its own numbers, such as cost per click (CPC) and return on investment (ROI). We don’t publish the exact figures.',
    faqs: [
      { question: 'How do you set up Meta Ads targeting for an online shop?', answer: 'Start with the people who already buy from you. Look at what they have in common and aim the ads at similar people before opening them up to a wider audience. In this jewellery shop, traffic and the conversion rate went up once the ads began to reach people interested in the product.' },
      { question: 'Why are my Meta Ads not bringing in sales?', answer: 'It is usually one of two things. Either the ad reaches people who aren’t interested in what you sell, or the shop doesn’t help them decide once they arrive. In this case we worked on both, the targeting and the menu. Before raising the budget, check what each click costs you and what sales it brings.' },
      { question: 'What should you advertise on Meta Ads with a small budget?', answer: 'A few pieces, ideally videos from your profile that people have already liked. With this shop we chose two reels in January and another two in April. If you spread the same money over ten posts, each one has very little left to reach anyone.' },
      { question: 'When should you use an engagement campaign and when a sales campaign?', answer: 'An engagement campaign works all year, because it helps more people get to know the brand. A sales campaign works better when people have a reason to decide, such as the sales or a Christmas present. With this shop we planned the first every month and saved lead campaigns for those dates.' },
    ],
  },
  'redes-tienda-novias': {
    empresa: 'A boutique in Zaragoza that dresses brides, their mothers and guests. We describe the work without giving its name.',
    cifras: [
      { valor: '+10,000', etiqueta: 'Instagram followers, from about 4,000' },
      { valor: '8', etiqueta: 'months of content, from January to August 2025' },
      { valor: '2', etiqueta: 'posts a week in the plan, one of them a video' },
    ],
    reto: [
      'The boutique wanted a more polished Instagram that reached more people. It had about 4,000 followers, mostly women aged 35 to 65. We also wanted to reach younger women, who are starting to have weddings in the diary.',
      'Until then it posted a still photo every two or three days. You saw the dress, but hardly ever the person who serves you when you walk in. And getting in front of the camera was exactly what they found hardest.',
    ],
    fases: [
      { titulo: 'What to talk about', texto: 'We chose <strong>four topics</strong>. Tips on dressing for a wedding, trends, fashion chats and the shop’s own brides. Daily life in the shop was kept for stories.' },
      { titulo: 'Ideas for each type of wedding', texto: 'A guest doesn’t dress the same for a <strong>day or an evening wedding, in the country or in the city</strong>. Many videos came from that. We also answered very specific questions, such as whether flat shoes are fine or how to keep warm at a winter wedding.' },
      { titulo: 'The staff on camera', texto: 'We brought the ideas and filming took place in the shop itself, with one two-hour session a month in the plan. How approachable the staff were was what people liked most.' },
      { titulo: 'Each topic in its season', texto: 'January was for the mothers of the couple and customised shoes. Spring was for bags, christenings and first communions, and June and July for summer brides and guests. That is how we prepare calendars for <a href="/en/services/social-media/">social media and content</a>.' },
    ],
    resultado: 'The account went from about 4,000 followers to more than 10,000. The jump came with several viral videos that gave ideas for guest dresses. It showed in the shop too, where customers came in from Instagram, above all after we posted ideas for different types of wedding.',
    faqs: [
      { question: 'How can a clothes shop get more followers on Instagram?', answer: 'With videos that give ideas for a specific occasion. This boutique went from about 4,000 to more than 10,000 followers, and the jump came with viral videos of guest dresses. People also really liked seeing the staff. Before that, it only posted a photo of the dress every two or three days.' },
      { question: 'Which Instagram content ideas work for a clothes shop?', answer: 'The ones that answer what customers wonder before buying. In this boutique they were dresses for each type of wedding, flat shoes, styles for the mother of the couple or how to keep warm in winter. Each question can become a video, and the season tells you which one to post.' },
      { question: 'How many times a week should you post on Instagram?', answer: 'As many as you can keep up without lowering the quality. For this boutique we planned two posts a week, at least one of them a video, with stories on the side for daily life. It is better to keep that pace for several months than to post daily for three weeks and stop.' },
      { question: 'Does Instagram bring customers to a physical shop?', answer: 'In this case, yes. Customers came in saying they had come from Instagram, and it happened more when we posted ideas for day, evening, country or city weddings. We don’t have an exact count, so if you want to measure it, ask at the counter how people found you and write it down.' },
      { question: 'How do you film in a shop if people don’t like being on camera?', answer: 'Bring the ideas ready and film somewhere familiar. The staff here found it hard, so we supplied the ideas and filming took place in their own shop, in sessions planned for two hours. In the end, what followers liked most was how approachable they were.' },
    ],
  },
  'redes-sector-agrario': {
    empresa: 'A supplier for farming and livestock and two plant nurseries. We describe the work without giving their names.',
    cifras: [
      { valor: 'More than 35', etiqueta: 'weeks of content prepared from May 2022' },
      { valor: '4', etiqueta: 'channels (Instagram, Facebook, LinkedIn and the website)' },
    ],
    reto: [
      'The three companies wanted the same thing, for their brand to be recognised and for their customers to trust it.',
      'A farmer soon notices when a text was written by someone who has never set foot on a farm, and we came from marketing. Their technicians were the ones who knew. We had to get that information from them every week and publish it without changing its meaning.',
    ],
    fases: [
      { titulo: 'One person in charge of each topic', texto: 'At the supplier, each area had someone who sent us the information and photos. One covered animal health, another seeds and another farm fencing. We wrote it so it was easy to follow, with the technical detail intact.' },
      { titulo: 'The farming season sets the calendar', texto: 'The nursery talked about whatever was in season. <strong>Almond and flat peach trees in June, apricot in July, grafting and bookings in August</strong>. After that came rootstocks and the autumn trade fairs.' },
      { titulo: 'A text for each channel', texto: 'The same news was written one way for Instagram and Facebook and another for LinkedIn, where suppliers and professionals are. Some of it also went on the website. It is how we handle a company’s <a href="/en/services/social-media/">social media</a>.' },
      { titulo: 'LinkedIn for the team', texto: 'We gave the supplier’s team two sessions on LinkedIn. For the almond trees we also prepared a campaign email.' },
    ],
    resultado: 'What worked best was consistency. Posting what their technicians told us, week after week, strengthened each brand’s positioning. We don’t give names or account figures.',
    faqs: [
      { question: 'How do you do agricultural marketing on social media?', answer: 'By regularly posting what your technicians know. In this project, each topic had someone in charge inside the company who sent us the information and photos, and we wrote it for each network. The farming season set the calendar, with almond trees in June or grafting in August. It came to more than 35 weeks of content.' },
      { question: 'What can social media do for an agricultural company?', answer: 'It helps people recognise the brand and trust it. That is what these three companies wanted. Anyone buying plants, seeds or farm equipment wants to know who they are dealing with, and seeing a team that knows its trade every week helps build that trust.' },
      { question: 'What can an agricultural company post on social media?', answer: 'What is happening in the field that week. At the nursery it was each month’s varieties, bookings and trade fairs. At the supplier, animal health, seeds and fencing. Customers already have these topics in mind and the company knows them first hand.' },
      { question: 'Who writes an agricultural company’s technical content?', answer: 'Two people. The technician provides the facts and photos, and whoever runs social media writes it and adapts it to each channel. It helps to have one person in charge of each topic inside the company, so information arrives every week and someone checks that it is right.' },
      { question: 'Is LinkedIn useful for an agricultural company?', answer: 'It can be useful for dealing with suppliers, distributors and technicians. In this case we wrote a separate text for LinkedIn, different from the Instagram one, and gave the team two sessions on how to use the network. We don’t have data on which network brought the best results, so treat it as an option to try.' },
    ],
  },
  integra: {
    empresa: 'A strategic management and business consultancy for SMEs, family businesses and mid-sized companies.',
    cifras: [
      { valor: '4-5', etiqueta: 'client companies served by the new line' },
      { valor: '1', etiqueta: 'digital services line built from scratch' },
    ],
    reto: [
      'Integra wanted to add a line of digital communication services to its value proposition, beyond traditional management consulting. They asked me to develop it and get it running.',
    ],
    fases: [
      { titulo: 'Its own digital presence', texto: 'The first step was building Integra’s digital presence from scratch, starting with its corporate website, so the consultancy had digital credibility before offering it to its clients.' },
      { titulo: 'Serving its clients', texto: 'From there I worked directly with <strong>4-5 of Integra’s client companies</strong> on digital strategy, communication planning, consulting and social media management. Each client had a different starting point, which required an individual diagnosis before any execution.' },
    ],
    resultado: 'The digital services line joined Integra’s catalogue, with communication plans, social media and public relations. In 2026 the consultancy removed those services from its catalogue when it renewed <a href="/en/case-studies/web-integra/">its website</a>. The most valuable part was working in pure consulting, where the client is a general management team making decisions with real impact and the consultant has to earn their trust before any recommendation is heard.',
  },
  broco: {
    empresa: 'A sustainable urban fashion brand created from scratch by three friends in Zaragoza.',
    cifras: [
      { valor: '400-500', etiqueta: 'orders' },
      { valor: '5,000', etiqueta: 'followers built from scratch' },
      { valor: '€0', etiqueta: 'outside investment, up to break-even' },
    ],
    reto: [
      'Broco was born with no budget, no outside team and no instruction manual. The ambition was to become a distinctive national brand in sustainable urban fashion, with organic cotton as the product standard and a young, consistent visual line with character.',
      'The name came from merging “brother” with “co”, the nickname that defines the way people talk in Zaragoza, and the visual hero was broccoli: a deliberately bold symbol that broke with the seriousness of conventional fashion and anchored the sustainability message with a personality of its own.',
    ],
    fases: [
      { titulo: 'Everything built from scratch', texto: 'Everything Broco needed to exist had to be built: the business and feasibility plan, the complete visual identity, the brand narrative, the packaging, the product design, supplier negotiation, the eCommerce and the social media strategy. When orders came in, we packed and shipped them ourselves too.' },
      { titulo: 'Brand and business strategy', texto: 'I took on the brand strategy, the commercial decisions, the visual identity and the business architecture. I did not just design: I also thought about margins, positioning and how to build something that could scale.' },
    ],
    resultado: 'The result was real: <strong>400-500 orders</strong> and a community of <strong>5,000 followers</strong> built from scratch, with no outside investment, up to break-even. The project ended by a conscious decision: differences in commitment and vision between partners created a tension we chose to resolve before it affected what mattered most. It was one of the most honest lessons about leadership, roles and expectations, and it shapes how I work with teams and clients today.',
    destacado: {
      titulo: 'The brand',
      texto: 'Organic cotton T-shirts in soft colours, positive messages and an outdoor life: the identity we built for Broco, from the cap to the print.',
      galeria: [
        'Black cap with the Broco logo',
        'Mint green Broco T-shirt',
        'Blue Broco T-shirt with a print on the back',
        'Yellow Broco T-shirt with the message “kind people are my kinda people”',
      ],
    },
  },
  'muebles-rey': {
    empresa: 'A brand of Grupo Rey Corporación, one of the longest-established furniture retail groups in Spain.',
    cifras: [
      { valor: '25,000', etiqueta: 'followers, up from about 15,000' },
      { valor: '€20,000+', etiqueta: 'a month on Meta Ads, across Muebles Rey and Muebles Tuco' },
      { valor: '>1.5%', etiqueta: 'CTR on conversion campaigns' },
    ],
    reto: [
      'Muebles Rey is a national brand with years of history, and the group wanted to take its style and brand where it was aiming, with social media and paid media management up to date.',
    ],
    fases: [
      { titulo: 'Full social media management', texto: 'Strategy, editorial planning, production and community, with its own voice inside a group where I ended up running the digital communication of up to <strong>6 brands in parallel</strong>. In the group I also led more than 3 store opening events, coordinating the physical presence, the social media coverage and the follow-up.' },
      { titulo: 'Paid media run separately', texto: 'The Meta Ads campaigns for Muebles Rey and Muebles Tuco added up to more than <strong>€20,000 a month</strong>, segmented by brand, product and season: awareness campaigns with CPMs below the retail average, and conversion campaigns with a CTR above <strong>1.5%</strong> and positive ROAS on the main product lines.' },
      { titulo: 'A leading agency to raise the brand', texto: 'The brand needed more detailed and specialised attention than could be given entirely in-house. I identified the best communication agency, proposed it and brought it in, and we worked in a complementary way. It is still with the brand today.' },
      { titulo: 'Perspectivas, the brand’s video podcast', texto: 'Perspectivas had already been attempted with another agency without the expected result. We put it together with the production of the agency we brought in, aligned with Muebles Rey’s message, style and new identity, and ran the paid media campaigns to promote it ourselves.' },
    ],
    resultado: 'During my time, the Muebles Rey community grew from roughly <strong>15,000 to 25,000 followers</strong>, with more engagement and organic reach. And the agency we chose is still with the brand: the best decisions are the ones that keep working after you have gone.',
    comparativas: ['Muebles Rey followers'],
    destacado: {
      titulo: 'Perspectivas, the Muebles Rey video podcast',
      texto: 'Trailer of the brand’s video podcast: put together with the agency’s production and launched with our own paid media campaigns.',
      video: 'Trailer of Perspectivas, the Muebles Rey video podcast',
    },
  },
  'muebles-tuco': {
    empresa: 'A brand of Grupo Rey Corporación, one of the longest-established furniture retail groups in Spain.',
    cifras: [
      { valor: '35,000', etiqueta: 'followers, up from about 20,000' },
      { valor: '6', etiqueta: 'group brands, each with its own voice, in parallel' },
      { valor: '€20,000+', etiqueta: 'a month on Meta Ads, across Muebles Tuco and Muebles Rey' },
    ],
    reto: [
      'Muebles Tuco shared the stage with other brands in the same group. It needed to grow on social media with its own voice, one that would not be confused with <a href="/en/case-studies/muebles-rey/">Muebles Rey</a> or the rest.',
    ],
    fases: [
      { titulo: 'Full social media management', texto: 'Strategy, editorial planning, production and community. I ended up running the digital communication of up to <strong>6 group brands in parallel</strong>, including franchises, so each one needed a distinct identity and clear criteria so as not to be confused with the others.' },
      { titulo: 'Meta Ads', texto: 'The Meta Ads campaigns for Muebles Tuco and Muebles Rey added up to more than <strong>€20,000 a month</strong>, segmented by brand, product and season, with conversion campaigns above <strong>1.5%</strong> CTR and positive ROAS on the main product lines.' },
      { titulo: 'Opening workshop in Castellón', texto: 'For the opening of a new store in Castellón, I prepared and ran the opening workshop: a hands-on activity with customers in the store itself, decorating ceramic pieces around a table.' },
      { titulo: 'Brand spot', texto: 'I led the production of a spot for Muebles Tuco: creative idea, script, planning and coordination of the shoot, including proposing and hiring the band that stars in it, and final supervision to keep it consistent with the brand identity.' },
    ],
    resultado: 'During my time, the Muebles Tuco community grew from roughly <strong>20,000 to 35,000 followers</strong>, with more engagement and organic reach.',
    comparativas: ['Muebles Tuco followers'],
    destacado: {
      titulo: 'Muebles Tuco brand spot',
      texto: 'Live music, brand atmosphere and product, from idea to shoot.',
      video: 'Muebles Tuco brand spot',
    },
  },
  slm: {
    empresa: 'A brand of Grupo Rey Corporación, the same furniture retail group as Muebles Rey and Muebles Tuco.',
    cifras: [],
    reto: ['SLM, a brand from the same group, needed signage for several of its stores.'],
    fases: [
      { titulo: 'In-store signage', texto: 'As the group’s marketing team, we were in charge of developing the signage for several of its stores.' },
    ],
    resultado: 'Its own signage in several SLM stores, within the same group where I also ran <a href="/en/case-studies/muebles-rey/">Muebles Rey</a> and <a href="/en/case-studies/muebles-tuco/">Muebles Tuco</a>.',
  },
};

export const getDetalleEn = (slug: string): DetalleCaso => {
  const es = DETALLES[slug];
  const t = EN[slug];
  return {
    ...es,
    empresa: t.empresa,
    cifras: t.cifras,
    reto: t.reto,
    fases: t.fases,
    resultado: t.resultado,
    videoAlt: t.videoAlt,
    videoPie: t.videoPie,
    faqs: t.faqs,
    antesDespues: es.antesDespues && t.antesDespues && { ...es.antesDespues, ...t.antesDespues },
    comparativas: es.comparativas?.map((c, i) => ({ ...c, etiqueta: t.comparativas?.[i] ?? c.etiqueta, unidad: 'followers' })),
    destacado: es.destacado && {
      ...es.destacado,
      titulo: t.destacado?.titulo ?? es.destacado.titulo,
      texto: t.destacado?.texto ?? es.destacado.texto,
      imagenAlt: t.destacado?.imagenAlt ?? es.destacado.imagenAlt,
      galeria: es.destacado.galeria?.map((g, i) => ({ ...g, alt: t.destacado?.galeria?.[i] ?? g.alt })),
      video: es.destacado.video && { ...es.destacado.video, titulo: t.destacado?.video ?? es.destacado.video.titulo },
    },
  };
};
