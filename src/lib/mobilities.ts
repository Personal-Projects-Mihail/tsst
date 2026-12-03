/**
 * Mobilities (LTTAs and key meetings) data for the Activities roadmap and detail pages.
 * Assets are copied to public/mobilities/{slug}/ by scripts/rename-mobility-media.mjs.
 */

export type MobilitySectionText = { type: 'text'; content: string };
export type MobilitySectionMedia = {
  type: 'media';
  imageIndices?: number[];
  pdfIndices?: number[];
  videoIndices?: number[];
  pptIndices?: number[];
};
export type MobilitySection = MobilitySectionText | MobilitySectionMedia;

export type Mobility = {
  slug: string;
  title: string;
  date: string;
  dateLabel: string;
  host: string;
  country: string;
  shortDescription: string;
  /** Paragraphs separated by a blank line. A paragraph whose lines all start with "- " is a list; supports **bold** and [text](url). */
  longDescription: string;
  /** Optional: list of image paths (legacy / when no manifest) */
  images: string[];
  /** Optional: list of video URLs or paths (legacy) */
  videos: string[];
  /** Optional group photo shown at the top of the detail page (path under /public) */
  coverImage?: string;
  /** Timeline dot style */
  variant: 'primary-dark' | 'primary' | 'accent';
  /** Optional: interleaved text + media sections for detail page (only for mobilities with assets) */
  sections?: MobilitySection[];
};

export const MOBILITIES: Mobility[] = [
  {
    slug: 'first-meeting',
    title: 'First Meeting',
    date: '2024-10',
    dateLabel: 'October 2024',
    host: 'All Partners',
    country: 'Online',
    shortDescription: 'Project launch and initial planning',
    longDescription:
      'The TSST project officially launched with a first meeting bringing together all partner organizations. This meeting established the project timeline, roles, and coordination mechanisms. Partners aligned on the Gantt chart, work package responsibilities, and communication channels for the 24-month collaboration.',
    images: [],
    videos: [],
    variant: 'primary-dark',
  },
  {
    slug: 'kickoff-macedonia',
    title: 'Kick-off Meeting in North Macedonia',
    date: '2025-02',
    dateLabel: '31 January – 1 February 2025',
    host: 'Xanadu Art',
    country: 'North Macedonia',
    shortDescription: 'Kick-off in Ohrid: partner stories, MBDT “Movement as Medicine”, self-acceptance workshops',
    longDescription: [
      "Our first mobility is behind us! From 31 January to 1 February 2025 we met at the kick-off meeting in North Macedonia to talk about mental health and to plan our further joint work on the project.",
      "Stigma quietly pushes people away from the support they need most. It creates feelings of shame, uncertainty and isolation. But together we can overcome it! During the meeting, partners from five countries (Poland, Spain, Turkey, North Macedonia and Curaçao) took on the topic of stigma.",
      "We began the first day of the mobility in Ohrid by introducing our organisations. Each partner had 10 minutes to share an inspiring story about their work. We then took part in the creative “Let’s Break the Ice!” icebreaking activity, which helped us get to know each other and build team spirit. The Turkish team introduced the concept and goals of the project – “What is Tackling Self-Stigma Together (TSST)?” – and Mihail Talev’s presentation introduced us to Mindfulness-Based Dance Therapy (MBDT) and its connection with self-stigma – “Movement as Medicine”.",
      "We also took a “Journey Through Time” – the magical old town of Ohrid told through stories, history and local heritage. We closed the day with “World Café – A Conversation That Changes Lives”, an open discussion on self-stigma among young people from the perspective of Dr Aleksandar Krajčeski and psychologist Alberta Guličoska.",
      "On the second day we learned to see our true selves – free from fear and doubt, full of strength and self-confidence. In the “Body Scan and Self-Portraits for Self-Acceptance” workshop with Vidanka Mojsoska, we explored the connection between the body and emotions. Drawing was not just art – it became a mirror of our inner world, a chance to look at ourselves with love and understanding, and to embrace our imperfections as part of our authentic selves.",
      "At the same time, through the art of filigree with Pavlina Shikaleska, patiently shaping delicate silver threads, we discovered that strength is born from attention to detail and gentleness. Just as each element wove into a harmonious whole, our sense of self-acceptance grew step by step – with love, patience and creativity.",
      "After the creative morning session we set off on a spiritual journey. Travelling through history, we reached the Bay of Bones, where we felt the vibrations of ancient communities, their struggles and their survival. The past showed us that survival and adaptation are part of human strength. Then, in the silence of the Monastery of St. Naum, we experienced the power of spirituality. The springs of the Drim river flowed calmly, reminding us that water always finds its way – just as we found our inner strength. Our souls grew stronger, our thoughts became clearer, and art and spirituality came together in a process of healing.",
      "**It was not just a day – it was an experience that shaped us.** We broke down the barriers we had built ourselves, creating space for acceptance and self-confidence.",
    ].join('\n\n'),
    images: [],
    videos: [],
    variant: 'primary',
    coverImage: '/images/MACEDONIA2025.jpg',
    sections: [
      { type: 'text', content: 'The kick-off in North Macedonia brought all TSST partners together for the first in-person meeting. Below are photos from the event and key documents.' },
      { type: 'media', imageIndices: [0, 1, 2], pdfIndices: [0] },
      { type: 'text', content: 'Partner presentations included the AI-powered chatbot app (Ilhan, BYC), Bright Youth Community and Tackling Self-Stigma Together (Dilek), dance as a tool against self-stigmatisation, and Xanadu Art. Logos and branding materials were shared in the Key Documents.' },
      { type: 'media', imageIndices: [3, 4, 5], pdfIndices: [1, 2] },
      { type: 'text', content: 'Aleksandar’s workshop materials (Daniel, Mia, Olivia) and reports from the meeting are available below. You can view or download all presentations and the detailed report.' },
      { type: 'media', imageIndices: [6, 7, 8], pdfIndices: [3, 4, 5] },
    ],
  },
  {
    slug: 'sevilla-ltta',
    title: 'Sevilla Training Activity (LTTA)',
    date: '2025-08',
    dateLabel: '25–29 August 2025',
    host: 'Sonríe a Europa',
    country: 'Spain',
    shortDescription: 'Breaking the stigma around depression: World Café, mindfulness-based art therapy, AI and flamenco',
    longDescription: [
      "The second mobility took place in Seville, Spain, from 25 to 29 August 2025 and was an intense week of learning, reflection and cultural exchange. During this trip we focused on breaking down the stigma surrounding depression and mental health.",
      "Led by passionate trainers Mariami Chokheli and Dilek Keçelioğlu, participants took part in a wide range of interactive workshops – from World Café discussions about invisible struggles and the stories we tell ourselves, to hands-on sessions of mindfulness-based art therapy. Highlights included creative expression through art, technology and artificial intelligence, which helped us discover new ways of managing emotions and supporting mental well-being.",
      "Participants created gratitude journals addressed to their inner child, wrote personal reflections, and experienced healing body-scan meditations and mindful art. These shared moments built deep connections, encouraged openness, and reminded us that mental health concerns everyone.",
      "We also continued our journey outdoors, connecting with nature during an “artistic commitment walk” in María Luisa Park, using natural materials to symbolise promises of self-forgiveness and resilience. The energy and spirit of Seville came alive during an unforgettable flamenco workshop, where we celebrated emotional release and inner strength.",
      "We closed our stay in Seville with a thorough evaluation, planning for the next mobility in Curaçao, a cultural trip to Córdoba and a certificate ceremony.",
    ].join('\n\n'),
    images: [],
    videos: [],
    variant: 'primary',
    coverImage: '/images/SPAIN2025.jpg',
    sections: [
      { type: 'text', content: 'The Sevilla Training Activity (LTTA) included sessions led by the Turkish team. Below you can find the BYC Programme presentation and supporting PDFs.' },
      { type: 'media', pptIndices: [0], pdfIndices: [0, 1] },
      { type: 'text', content: 'Faces of the Inner World and paper-based design materials are available for download, along with the group workshop and print-out resources.' },
      { type: 'media', pdfIndices: [2, 3, 4, 5, 6, 7] },
    ],
  },
  {
    slug: 'kickoff-curacao',
    title: 'Curaçao LTTA',
    date: '2025-11',
    dateLabel: '8–12 November 2025',
    host: 'ASEAC',
    country: 'Curaçao',
    shortDescription: 'Learning mobility on Acceptance and Commitment Therapy (ACT) against self-stigma',
    longDescription: [
      "From 8 to 12 November 2025, the Caribbean island of Curaçao hosted an international Erasmus+ learning mobility on preventing self-stigma among young people using Acceptance and Commitment Therapy (ACT). Youth workers and educators from Poland, North Macedonia, Turkey, Spain and Curaçao took part.",
      "The mobility could be funded by Erasmus+ because Curaçao is an autonomous country within the Kingdom of the Netherlands, which allows the island to take part in European programmes and international cooperation in non-formal education.",
      "The programme combined workshops, personal reflection, outdoor activities and elements of modern technology, creating a coherent, in-depth path for developing participants’ competences. From the first days the focus was on building a safe, supportive atmosphere and mutual trust within the international group. Motivational sessions and daily debriefings encouraged mindfulness, self-observation and openness to the experiences of others.",
      "An essential part of the mobility was learning the foundations of Acceptance and Commitment Therapy (ACT) and its relevance to work with young people experiencing self-stigma. Participants worked on elements such as present-moment awareness, acceptance of thoughts and emotions, cognitive defusion, personal values, committed action and the concept of “self as context”. These topics were consistently combined with practical exercises that can be used in everyday work with young people.",
      "Strong emphasis was placed on creative and narrative methods. Workshops on metaphor, drawing and storytelling allowed participants to explore self-stigma from a personal and cultural perspective. Working in international groups revealed differences, but also many similarities, in how inner criticism is experienced in different countries. Participants also created short films and reels showing the impact of ACT on mental well-being, while learning to use social media as a tool for supporting and educating young people.",
      "A modern element of the programme was a workshop on AI applications that support mental health and well-being. Participants tested selected tools and analysed their potential, limitations and ethical aspects, considering how to bring technology responsibly into educational and support work.",
      "Outdoor activities played a significant role, taking place in Curaçao’s natural spaces, including Caracasbaai and Mambo Beach. Exercises such as “Sensory Walk”, “Leaves on a Stream”, “Tree Perspective”, the photographic “Catch Acceptance”, a sound map and a body compass let participants experience ACT principles through contact with nature, the body and the senses. These activities strengthened mindfulness, a sense of calm, group integration and a deeper understanding of working with emotions and thoughts.",
      "The mobility also had an intercultural and integrative dimension. Informal evening programmes, city walks, getting to know the local culture and joining sporting events together helped build relationships, mutual understanding and the exchange of experience between partners from different countries.",
      "The whole mobility was an intensive learning process in which theory was consistently linked with practice. Participants left Curaçao with concrete tools for working with young people, deeper self-awareness, and a strong sense of community and inspiration to keep working on preventing self-stigma and supporting young people’s mental well-being.",
    ].join('\n\n'),
    images: [],
    videos: [],
    variant: 'primary',
    coverImage: '/images/CURACAO2025.jpeg',
  },
  {
    slug: 'virtual-mobility',
    title: 'Virtual Mobility (Virtual LTTA)',
    date: '2026-01',
    dateLabel: 'January 2026',
    host: 'All Partners',
    country: 'Online',
    shortDescription: 'Understanding AI: from basics to breakthroughs, and EmpowerMe URL',
    longDescription:
      'The virtual mobility (Virtual LTTA) brought partners together online for a session on “Understanding AI: from basics to breakthroughs”. The recording and screenshots document the session; the EmpowerMe URL resource is available for download.',
    images: [],
    videos: [],
    variant: 'primary',
    sections: [
      { type: 'text', content: 'The Virtual Mobility (Virtual LTTA) focused on understanding AI and its role in the project. Watch the presentation video and browse screenshots from the session.' },
      { type: 'media', videoIndices: [0], imageIndices: [0, 1, 2, 3] },
      { type: 'text', content: 'The EmpowerMe URL resource and additional screenshots from the meeting are available below.' },
      { type: 'media', pdfIndices: [0], imageIndices: [4, 5, 6, 7, 8] },
    ],
  },
  {
    slug: 'final-meeting-poland',
    title: 'Final Meeting in Poland',
    date: '2026-10',
    dateLabel: '2026',
    host: 'GASZO',
    country: 'Poland',
    shortDescription: 'Project summary: results, EmpowerMe app and the change that continues',
    longDescription: [
      "After more than two years of working together, we have completed the international Erasmus+ project “Tackling Self-Stigma Together” (TSST).",
      "Together with our partner organisations, we addressed self-stigma – shame, self-criticism, low self-esteem and the fear of seeking help in a mental health crisis. We learned to recognise its signs, to talk about mental health without judgement, and to create a more empathetic and safe environment for young people.",
      "During the international learning activities we explored and tested methods based on, among others, Mindfulness-Based Art Therapy (MBAT) and Acceptance and Commitment Therapy (ACT). We worked through art, movement, visualisation, contact with nature, storytelling, mindfulness, self-reflection and group activities.",
      "The project produced concrete results:",
      "- an application using artificial intelligence – a digital tool that lets users describe their situation and receive a supportive response and information that helps them better understand their own experiences: [EmpowerMe on Google Play](https://play.google.com/store/apps/details?id=com.kod48.empowerme);\n- a set of practical methods and exercises based on MBAT and ACT that can be used in activities with young people and with those who work with young people;\n- short films and videos showing the impact of MBAT and ACT methods on well-being and ways of counteracting self-stigma;\n- the project website and social media channels, where knowledge, partners’ experiences and the results of our joint work were shared;\n- educational and promotional materials supporting conversations about self-stigma, empathy, self-acceptance and mental health;\n- an international network of cooperation and shared experience that will stay with us after the formal end of the project.",
      "The most important result, however, is not a single tool. It is a change in how we see things: greater attention to what may be hidden behind a young person’s words and behaviour, and a readiness to listen without judging, diagnosing or imposing ready-made solutions.",
      "We thank all the partner organisations, trainers, participants and everyone involved in this shared journey. Every meeting, exercise, conversation and reflection became part of this change.",
      "The project is ending, but its results remain in our organisations, our communities and our everyday work with young people.",
      "**The project ends here. The change continues through us.**",
    ].join('\n\n'),
    images: [],
    videos: [],
    variant: 'accent',
    coverImage: '/images/POLAND2025.jpeg',
  },
];

export function getMobilityBySlug(slug: string): Mobility | undefined {
  return MOBILITIES.find((m) => m.slug === slug);
}

export function getAllMobilitySlugs(): string[] {
  return MOBILITIES.map((m) => m.slug);
}
