// Blog posts: one per podcast episode. Each post offers three ways in:
// watch (YouTube), listen (MP3), and read (the full episode as text).
// To add an episode, add an object to the top of `blogPosts`.

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string; // ISO date
  description: string;
  youtubeId: string;
  audioSrc: string;
  image: string;
  durationLabel: string;
  takeaways: string[];
  sections: BlogSection[];
  sources: { label: string; url: string }[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "hot-flashes-twinkle-lights-executive-dysfunction",
    title: "Hot Flashes, Twinkle Lights & Executive Dysfunction: Neurodivergent Women in Perimenopause",
    date: "2026-12-15",
    description:
      "The holidays are the most sensory, social and planning-heavy season of the year. If you're neurodivergent and in perimenopause or menopause, your brain is running on changing chemistry while you do it. Here's what the research says, and how to make December survivable.",
    youtubeId: "YMQIIjmr4v8",
    audioSrc: "/episodes/hot-flashes-twinkle-lights-executive-dysfunction.mp3",
    image: "/blog/hot-flashes-twinkle-lights-executive-dysfunction.jpg",
    durationLabel: "15 min",
    takeaways: [
      "Why women with ADHD are nearly twice as likely to have severe perimenopausal symptoms",
      "How menopause can amplify autistic sensory sensitivity and burnout",
      "A seven-part holiday survival toolkit for neurodivergent women in midlife",
    ],
    sections: [
      {
        heading: "Hey, it's Liz",
        paragraphs: [
          "Neurodivergent, dance-obsessed, resident truth-teller with a flair for emotional excavation and inappropriate laughter. And this month, I'm also a woman in her fifties attending holiday parties with a personal space heater built into her chest.",
          "Have you ever stood in a crowded kitchen in December, wearing a sweater you picked because it was festive, and suddenly realized your body has decided to host its own private summer? While someone is blending something. While a child is crying. While three people are talking to you at once, and the oven timer is going off, and somebody's aunt is asking what you've been up to, and your brain just... leaves the building?",
          "Yeah. This one is for you.",
          "It's for the neurodivergent women. Autistic, ADHD, both, or somewhere else on the beautifully messy map. The ones who are somewhere in perimenopause or menopause, and who are being asked to do the most sensory, social, and executive-function-heavy season of the entire year... with a brain that's running on changing chemistry. We are going to laugh about it, because if we don't, we'll cry into the gravy. And then we're going to get real about what is actually happening in our bodies and our brains, because there is research on this now, and it matters.",
        ],
      },
      {
        heading: "Meet the cast of a neurodivergent, perimenopausal holiday",
        paragraphs: [
          "First, The Thermostat. Not a person. A battlefield. The host keeps the house at a cozy seventy-eight degrees, and you are standing next to the oven, glowing like a Yule log, fanning yourself with a paper plate and smiling like everything is fine.",
          "Next, The Relative Who Says You Look Tired. Thank you. I am tired. I have been tired since 2019. Would you like to hear about my sleep architecture? No? Okay.",
          "Then we have The Executive Function Ghost. She used to live here. She knew where the gift receipts were. She remembered the dates. She bought the wrapping paper in October. Now? She left. No forwarding address. I found a half-wrapped present in the dryer.",
          "And finally, our headliner, The Mask. The one you put on at the front door. Smile, nod, hug, ask about their trip, laugh at the right time, don't mention that the lights are too bright and the music is too loud and someone's perfume is actively attacking your sinuses. The Mask works overtime in December. And here's what nobody tells you: in midlife, The Mask gets heavier.",
        ],
      },
      {
        heading: "A perimenopausal December",
        paragraphs: [
          "Let me paint you a picture. It's the holiday party. I walk in, and my nervous system immediately files a complaint. The lights are flickering. Not metaphorically. Someone bought the twinkle setting. The music is a remix of a song I already didn't like. And there's a candle called something like Cinnamon Explosion, and it is doing exactly what it says.",
          "On a normal day, neurodivergent me can handle maybe two of those things. Three if there's a snack. But perimenopausal me? She has no buffer. None. It's like my brain used to have a screen door, and now it's just an open doorway, and everything walks right in. Sound. Smell. Light. Your uncle's opinions about the economy. All of it.",
          "And then the hot flash arrives. Have you ever had a hot flash while wearing a turtleneck at a family dinner? It's an experience. It starts in your chest like a little campfire, and then it climbs. Your neck. Your face. Your scalp. Your soul. And you have to sit there, passing the green beans, pretending you're not slowly becoming a rotisserie chicken.",
          "Now, add the ADHD. Because December is basically an executive function obstacle course designed by someone who hates us. Buy gifts. Remember who you're buying for. Remember what they like. Remember that you already bought one in November and hid it somewhere so safe that not even the FBI could find it. Mail the cards. Find the stamps. Find the addresses. Remember the potluck. Remember what you signed up to bring. I once showed up to a cookie exchange with a rotisserie chicken. I'm not saying it was a hot flash thing. I'm not saying it wasn't.",
          "And memory. Oh, the memory. I walk into a room, and I don't just forget why I came in. I forget what room it is. I forget whose house I'm in. I'm standing in the pantry holding a single candy cane like it's evidence in a trial.",
          "And here's the part that makes me want to scream into a pillow. For years, I got really good at compensating. I had systems. I had sticky notes on my sticky notes. I had alarms named things like DON'T FORGET THE THING. And it worked. Mostly. And then, sometime in my forties, the systems just... stopped working. Same alarms. Same lists. Same me. But it was like someone had quietly lowered the battery in my brain from a hundred percent to sixty, and never told me.",
          "If you're nodding right now, please hear me. You are not lazy. You did not suddenly forget how to be an adult. Something real is happening.",
        ],
      },
      {
        heading: "Hormones, dopamine and the numbers",
        paragraphs: [
          "Perimenopause is the transition before menopause, and for most women it starts somewhere in our early to mid-forties. Menopause itself, in the United States, happens on average around 51. And the defining feature of perimenopause isn't just that hormones go down. It's that they swing. Up, down, sideways, unpredictably, sometimes for years.",
          "Why does that matter for neurodivergent brains? Because estrogen isn't just a reproductive hormone. It works with the brain chemicals that run attention, mood and memory, including dopamine, the chemical so many ADHD brains are already running short on. Researchers think that when estrogen drops and swings, dopamine signaling gets less reliable. So the ADHD brain, which was already working with a smaller tank, loses some of its fuel line.",
          "In 2025, researchers in Iceland published a large population study in European Psychiatry comparing perimenopausal symptoms in women with and without ADHD. Among the women with ADHD, about 54% had severe perimenopausal symptoms. Among women without ADHD, about 30%. That's nearly double. And the gap showed up early, even in women in their late thirties.",
          "Then there's a big reader survey from ADDitude, the ADHD magazine: 94% of the women who answered said their ADHD symptoms got worse during perimenopause and menopause. That's a survey, not a clinical trial. But when almost everyone in the room raises their hand, you pay attention.",
          "And here's the one that made me sit down. Psychologist Jeanette Wasserstein and her colleagues surveyed about four thousand women in that same community. When they asked when these women were first diagnosed with ADHD, the biggest cluster was during perimenopause. For a lot of us, the hormonal shift is what finally ripped the mask off. The coping strategies stopped working, and that's when someone finally said: oh. It was ADHD all along.",
          "That's not a coincidence. That's a pattern.",
        ],
      },
      {
        heading: "The autistic side, and why the holidays hit harder",
        paragraphs: [
          "The research here is newer, but it's saying something really important. Until about 2020, almost nobody had studied autistic women in menopause, which tells you everything about how much we've been studied in general. Researchers like Rachel Moseley in the UK started asking autistic women directly. And what they kept hearing was this: menopause turned up the volume on autistic traits. Sensory sensitivity got stronger. Emotional regulation got harder. And the coping strategies that had worked for decades... stopped working.",
          "In more recent studies, autistic women described the sensory and emotional intensity of menopause as overwhelming and disorienting. Some described rage, burnout and emotional volatility they'd never had before. And many said they didn't fit into the usual menopause support groups, because those spaces weren't built for how we experience the world.",
          "So now picture what the holidays ask of that brain. The holidays are a sensory event: lights, music, crowds, smells, scratchy clothes, food textures, hugs you didn't ask for. They're a social event: small talk, big feelings, old family roles. And they're an executive function event: planning, shopping, cooking, scheduling, remembering. All at once, for weeks.",
          "And who usually carries that planning? Researchers at the University of Bath and the University of Melbourne studied about three thousand parents in the United States. Mothers handled about 71% of the household mental load. In December, that load doesn't just grow. It throws a party. On top of that, the American Psychological Association found that about four in ten adults say their stress goes up during the holiday season.",
          "So here's the equation. A brain that's more sensitive to sensory input. Less dopamine fuel for executive function. Interrupted sleep from night sweats. The mental load of the whole season. And the extra effort of masking through all of it. Of course you're exhausted. Of course you snapped at someone over the wrapping tape. Of course you cried in the car outside the grocery store. That's not a character flaw. That's a nervous system at capacity.",
          "And I want to name something gently. For a lot of us, the holidays also hold grief. People who aren't at the table anymore. Families that are complicated. Relationships that ended. When your hormones are swinging and your sensory system is already maxed out, grief doesn't sit politely in the corner. It shows up loud. That's allowed too.",
        ],
      },
      {
        heading: "My holiday survival toolkit",
        paragraphs: ["Here's what I'm trying, imperfectly, this year."],
        list: [
          "Lower the bar on purpose. Pick the three holiday things that actually bring you joy, and let the rest go. Store-bought cookies count. Gift cards count. Showing up for one hour instead of four counts.",
          "Build a sensory survival kit. Earplugs or loop earbuds. Sunglasses for the twinkle lights. A cold water bottle or a little handheld fan for hot flashes. Layers you can peel off. Soft clothes. I'm not saying wear sweatpants to the party. I'm saying you could, and I'd support you.",
          "Schedule your exits before you arrive. Tell yourself, and the people who matter, when you're leaving. Plan a decompression break in the middle. Five minutes in the bathroom, the car, or a quiet bedroom is not rude. It's maintenance.",
          "Outsource your memory. One list, one place. Not seven lists. Put gift ideas, dates and who's bringing what in one app or one notebook, and set reminders for the important ones. Your Executive Function Ghost isn't coming back for the holidays. Hire a replacement.",
          "Protect your sleep like it's a gift you're giving yourself. Cooler bedroom, breathable sheets, and less alcohol and late sugar if you notice they make the night sweats worse. Sleep is where the buffer comes back.",
          "Talk to your doctor, and bring your neurodivergence into the room. If your ADHD or autistic symptoms got noticeably worse in your forties or fifties, say that out loud, and ask about the connection to perimenopause. Ask about your options, including whether hormone therapy or adjusting ADHD treatment could help. A lot of providers still don't connect these dots, so you may have to hand them the dots.",
          "Unmask somewhere this season. Even for an hour. Find the person, or the room, where you don't have to perform. That's where your energy comes back.",
        ],
      },
      {
        heading: "What I want you to walk away with",
        paragraphs: [
          "You are not losing your mind. You're not getting lazy. You're not failing at the holidays. You are a neurodivergent woman going through one of the biggest hormonal transitions of her life, during the most demanding season of the year. That's not weakness. That's a lot. And you're still here, still showing up.",
          "You don't have to make the holidays magical. You just have to make them survivable, and maybe, if you're lucky, a little bit yours.",
          "If this one hit home, send it to the friend who's fanning herself with a paper plate at every party this month. You know the one. Take care of your nervous system, drink some water, and I'll see you next time.",
        ],
      },
    ],
    sources: [
      { label: "Perimenopausal symptoms in women with and without ADHD, European Psychiatry (2025)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12538516/" },
      { label: "ADDitude reader survey on ADHD in perimenopause and menopause", url: "https://www.additudemag.com/brain-fog-adhd-medication-perimenopause-women/" },
      { label: "Jeanette Wasserstein, \"Does Menopause Cause ADHD?\", CHADD (2024)", url: "https://chadd.org/attention-article/does-menopause-cause-adhd" },
      { label: "ADDitude: estrogen, dopamine and ADHD in women", url: "https://www.additudemag.com/menopause-hormones-adhd-women-research/" },
      { label: "Moseley et al. on autistic menopause, Journal of Autism and Developmental Disorders", url: "https://link.springer.com/article/10.1007/s10803-021-05010-y" },
      { label: "Piper and Charlton, Journal of Health Psychology (2025)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12886563" },
      { label: "BPS Research Digest: autistic people face additional menopause challenges", url: "https://bps.org.uk/research-digest/autistic-people-face-additional-menopause-challenges" },
      { label: "University of Bath: mothers bear the brunt of the mental load", url: "https://bath.ac.uk/announcements/mothers-bear-the-brunt-of-the-mental-load-managing-7-in-10-household-tasks" },
      { label: "American Psychological Association holiday stress poll (2023)", url: "https://www.apa.org/news/press/releases/2023/11/holiday-season-stress" },
    ],
  },
];

export const getPostBySlug = (slug: string) => blogPosts.find((p) => p.slug === slug);
