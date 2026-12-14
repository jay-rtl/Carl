export const navigation = [
  ['Home', '/'],
  ['About', '/about/'],
  ['Representation', '/representation/'],
  ['Books', '/books/'],
  ['Featured Book to Film', '/featured-book-to-film/'],
  ['Approach', '/approach/'],
  ['Blog', '/blog/'],
  ['CAA', '/caa/'],
  ['Perspectives', '/perspectives/'],
  ['Contact', '/contact/'],
] as const;

export const services = [
  {
    title: 'Literary representation',
    slug: 'literary-representation',
    text: 'A thoughtful partnership between a distinctive voice and the possibilities ahead.',
    detail:
      'Good representation starts with an attentive reading of the work and a candid conversation about fit. From the first discussion of a manuscript to the preparation of a submission strategy, the purpose is to make informed decisions together.',
    points: [
      'A considered assessment of project fit',
      'Clear expectations and an agreed scope',
      'Thoughtful submission preparation',
    ],
  },
  {
    title: 'Editorial development',
    slug: 'editorial-development',
    text: 'Close reading. Honest conversation. A manuscript that feels more fully itself.',
    detail:
      'Development means looking beneath the sentences. What is the emotional movement of the book? Where does the structure support it, and where does attention drift? Editorial dialogue should give a writer a useful order of priorities while protecting the work’s individual character.',
    points: [
      'Structure, narrative movement, and pacing',
      'Character, argument, and point of view',
      'An achievable plan for substantive revision',
    ],
  },
  {
    title: 'Publishing strategy',
    slug: 'publishing-strategy',
    text: 'A clear-eyed view of your readership, your positioning, and your next step.',
    detail:
      'A publishing strategy translates the ambitions of a project into practical questions. Who is the intended reader? Which comparable books provide useful context? What materials will communicate the work clearly? Preparation brings these questions into focus without promising a particular outcome.',
    points: [
      'Readership and comparable-title context',
      'Query and proposal preparation',
      'Longer-term creative planning',
    ],
  },
  {
    title: 'Author advocacy',
    slug: 'author-advocacy',
    text: 'An author’s voice deserves to be heard, on the page and in every conversation.',
    detail:
      'Advocacy depends on communication that is direct, respectful, and useful. Writers should understand the options in front of them, have room to ask questions, and know what is being agreed. Any professional relationship needs a documented scope and mutual understanding.',
    points: [
      'Transparent professional communication',
      'Respect for creative priorities',
      'A relationship built around informed choices',
    ],
  },
];

export const steps = [
  {
    title: 'Discover',
    subtitle: 'Begin with listening.',
    text: 'Read the work on its own terms. Understand the voice, the intention, and the experience it hopes to create for a reader.',
  },
  {
    title: 'Develop',
    subtitle: 'Find the heart of the story.',
    text: 'Identify the changes that matter most. Shape a purposeful revision plan around structure, clarity, and emotional movement.',
  },
  {
    title: 'Position',
    subtitle: 'See the wider landscape.',
    text: 'Consider the intended audience, meaningful comparable titles, and a clear introduction to what makes this book distinctive.',
  },
  {
    title: 'Prepare',
    subtitle: 'Make the next step count.',
    text: 'Bring the manuscript and supporting materials together. Discuss expectations, questions, and a considered path forward.',
  },
];

export const books = [
  {
    slug: 'pride-and-prejudice',
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    year: '1813',
    genre: 'Fiction',
    color: 'rose',
    mark: 'P&P',
    note: 'The art of seeing beyond a first impression.',
    description:
      'Elizabeth Bennet’s wit meets a world of inheritance, social performance, and mistaken judgment. Austen makes a small social circle feel expansive through the precision of her observations.',
    craft:
      'Watch how a conversation can do several kinds of work at once: advancing a relationship, exposing a social rule, and allowing the reader to recognize something the speaker cannot. Austen’s irony rewards close attention to the distance between words and intentions.',
    source: 'https://www.gutenberg.org/ebooks/1342',
  },
  {
    slug: 'the-great-gatsby',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    year: '1925',
    genre: 'Fiction',
    color: 'teal',
    mark: 'G',
    note: 'The beautiful distance between longing and belonging.',
    description:
      'Nick Carraway looks back on a summer shaped by Jay Gatsby’s longing for Daisy Buchanan. The novel turns parties, houses, and carefully composed identities into a study of desire and its costs.',
    craft:
      'Pay attention to the narrator’s position. Nick is both participant and observer, and the tension between those roles shapes what the reader can know. Repeated images create connections that the story does not need to explain directly.',
    source: 'https://www.gutenberg.org/ebooks/64317',
  },
  {
    slug: 'jane-eyre',
    title: 'Jane Eyre',
    author: 'Charlotte Brontë',
    year: '1847',
    genre: 'Fiction',
    color: 'olive',
    mark: 'JE',
    note: 'A voice that insists on its own terms.',
    description:
      'From a difficult childhood to the charged atmosphere of Thornfield Hall, Jane tells the story of her search for autonomy, connection, and a life consistent with her convictions.',
    craft:
      'The direct address to the reader is part of the novel’s intimacy. Notice how Jane’s voice holds its moral and emotional position even when her circumstances change. A strong narrator offers more than information: she offers a way of understanding the world.',
    source: 'https://www.gutenberg.org/ebooks/1260',
  },
  {
    slug: 'little-women',
    title: 'Little Women',
    author: 'Louisa May Alcott',
    year: '1868–69',
    genre: 'Coming of age',
    color: 'ochre',
    mark: 'LW',
    note: 'Four lives. One home. A world of becoming.',
    description:
      'Meg, Jo, Beth, and Amy March grow into different ideas of a meaningful life. Domestic scenes become a setting for questions about work, ambition, responsibility, and the possibilities available to women.',
    craft:
      'An ensemble needs difference as well as connection. Each sister has a recognizable set of desires and habits, while shared spaces allow those desires to meet. Study the way ordinary objects and family rituals give emotional weight to change.',
    source: 'https://www.gutenberg.org/ebooks/514',
  },
  {
    slug: 'middlemarch',
    title: 'Middlemarch',
    author: 'George Eliot',
    year: '1871–72',
    genre: 'Fiction',
    color: 'plum',
    mark: 'M',
    note: 'The extraordinary lives inside an ordinary town.',
    description:
      'Dorothea Brooke, Tertius Lydgate, and their neighbors navigate the distance between ideals and daily life. Eliot’s connected stories ask what people owe to one another and how a community shapes individual choices.',
    craft:
      'A wide canvas still depends on specific moments. Follow the way one decision travels through several lives. The narrator’s patient movement between perspectives gives the reader a larger understanding than any single character can possess.',
    source: 'https://www.gutenberg.org/ebooks/145',
  },
  {
    slug: 'moby-dick',
    title: 'Moby-Dick',
    author: 'Herman Melville',
    year: '1851',
    genre: 'Adventure',
    color: 'navy',
    mark: 'M—D',
    note: 'An ocean of obsession, language, and possibility.',
    description:
      'Ishmael joins the Pequod and enters Captain Ahab’s pursuit of a white whale. The voyage accommodates adventure, meditation, technical digression, and a restless inquiry into how people make meaning.',
    craft:
      'Consider the relationship between form and ambition. Melville allows his subject to reshape the book’s structure. The practical lesson is not to copy the digressions, but to ask what formal choices your own project truly needs.',
    source: 'https://www.gutenberg.org/ebooks/2701',
  },
];

export const articles = [
  {
    slug: 'distinctive-literary-voice',
    title: 'The quiet power of a distinctive voice',
    category: 'The craft',
    image: 'reading',
    time: '4 min read',
    intro:
      'A voice becomes memorable through the quality of its attention. Before asking how a sentence sounds, ask what only this narrator would notice.',
    sections: [
      [
        'Attention before style',
        'Two narrators can walk into the same kitchen and enter different stories. One notices the unwashed cup; another notices that there are now two cups. The distinction is not decorative. It tells us about expectation, history, and the particular pressure of the moment. Begin a voice exercise by changing what a narrator attends to, rather than changing the vocabulary.',
      ],
      [
        'The distance between feeling and saying',
        'A narrator may describe a painful event with restraint or a trivial irritation with extravagance. That difference can reveal character. Read a passage aloud and ask whether its rhythm belongs to this person, in this moment. A polished sentence that could belong to anyone may be less useful than a plainer one that is unmistakably specific.',
      ],
      [
        'Make room for variation',
        'Consistency does not require a narrator to sound the same in every scene. People change registers around strangers, loved ones, and authority. Track what remains recognizable across those changes: a habit of qualification, a particular kind of humor, a tendency to look away. Those recurring choices can hold a voice together without flattening it.',
      ],
      [
        'An exercise for your next draft',
        'Choose a paragraph that describes a familiar place. Underline every detail. For each one, write a sentence explaining why the narrator notices it now. Replace two details that feel general with details shaped by the narrator’s immediate desire. Read both versions aloud. Keep the version that makes the scene more particular, even if it is less ornate.',
      ],
    ],
  },
  {
    slug: 'preparing-your-manuscript',
    title: 'Before you send the manuscript',
    category: 'Manuscript notes',
    image: 'pages',
    time: '4 min read',
    intro:
      'Readiness is more useful than perfection. A thoughtful final pass helps a reader meet the work without avoidable friction.',
    sections: [
      [
        'Separate the levels of revision',
        'A spelling pass cannot resolve a missing motivation, and a structural edit need not be interrupted by every awkward phrase. Work from the largest questions to the smallest. First examine the movement of the whole book, then the purpose of each scene or chapter, and finally the language that carries it.',
      ],
      [
        'Read the opening as a promise',
        'Your first pages establish a relationship with the reader. They suggest a voice, a pace, and a kind of attention. Ask a trusted reader what they expect after the opening, then compare that expectation with the book you have written. A gap may be intentional, but it should be understood.',
      ],
      [
        'Prepare a useful introduction',
        'A query needs a clear account of the central situation, the stakes, the category, and the manuscript’s stage. Use the recipient’s actual requirements. Keep professional background relevant, and distinguish a finished draft from work still in development. Do not attach a full manuscript unless it is requested.',
      ],
      [
        'Make the practical pass',
        'Check that the file opens, the pages are legible, and the title and contact details are consistent. Confirm the recipient and the requested format. Keep a private record of what you sent and when. A calm, repeatable process leaves more attention available for the next piece of writing.',
      ],
    ],
  },
  {
    slug: 'role-of-a-literary-agent',
    title: 'What a literary partnership should make possible',
    category: 'Representation',
    image: 'architecture',
    time: '4 min read',
    intro:
      'The useful question is not simply what an agent does. It is how a particular relationship will work, and what each person understands it to include.',
    sections: [
      [
        'Start with the actual scope',
        'Representation can involve editorial discussion, positioning, submissions, and professional negotiation, but the details differ. Ask what is included, who will carry out the work, and how decisions will be made. A clear written agreement gives both parties a shared point of reference.',
      ],
      [
        'Communication is part of the work',
        'Discuss how and when updates will be shared. Ask what happens when there is disagreement or a change of direction. No working relationship removes uncertainty from publishing, but a good communication process can make uncertainty easier to understand and respond to.',
      ],
      [
        'Distinguish preparation from prediction',
        'An informed submission strategy can improve the clarity of a project’s presentation. It cannot control an editor’s list, a publisher’s budget, or a reader’s response. Treat guarantees of publication or commercial success with care. Useful advice explains the reasoning behind a recommendation and acknowledges what remains unknown.',
      ],
      [
        'Think beyond one decision',
        'A sustainable partnership should leave room for an author’s developing interests. Make time to discuss the work that follows the current project and the practical boundaries that support a creative life. The aim is a relationship in which questions can be asked early and choices can be made with understanding.',
      ],
    ],
  },
  {
    slug: 'building-an-author-platform',
    title: 'Build a readership, one meaningful connection at a time',
    category: 'Publishing',
    image: 'books',
    time: '3 min read',
    intro:
      'An author’s public presence is most useful when it grows from the work and gives the right readers a reason to return.',
    sections: [
      [
        'Begin with a reader',
        'Describe a person who might value your work without starting with a platform or a follower target. What questions occupy them? Where do they already read, listen, or gather? A specific sense of audience helps you choose a form of communication that has a purpose.',
      ],
      [
        'Choose a sustainable practice',
        'A thoughtful monthly essay may serve a writer better than a daily schedule that becomes impossible to maintain. Select one channel you can use well. Give readers a clear expectation of what they will receive and how often. Ask for permission before adding anyone to a mailing list.',
      ],
      [
        'Look beyond the visible count',
        'A small group that reads closely, replies, or shares work with care can tell you more than a large number without context. Notice the conversations that deepen your understanding of the audience. Do not allow every measurable response to become an instruction about what you must write next.',
      ],
    ],
  },
  {
    slug: 'professional-book-proposal',
    title: 'A book proposal is an invitation to understand',
    category: 'Publishing',
    image: 'pages',
    time: '3 min read',
    intro:
      'The strongest proposal makes a project legible: its central promise, its intended reader, and the thinking that will sustain a whole book.',
    sections: [
      [
        'Name the promise',
        'Write a short account of what the reader will understand, experience, or be able to do after reading the book. Avoid language that could describe dozens of projects. A specific promise makes the rest of the proposal easier to evaluate.',
      ],
      [
        'Show the architecture',
        'A chapter outline should reveal movement, not only a list of topics. Explain why this sequence helps the reader. Sample material can demonstrate the relationship between the book’s ideas and its voice. Requirements vary, so read the intended recipient’s guidance before assembling the final document.',
      ],
      [
        'Keep the evidence proportionate',
        'Use verifiable information about relevant experience, audience, and comparable books. Explain what a comparison illuminates without suggesting that another title’s success predicts your own. An honest account of what is established and what remains to be developed gives a professional conversation firmer ground.',
      ],
    ],
  },
  {
    slug: 'editorial-revision-and-the-journey',
    title: 'Revision as an act of listening',
    category: 'The craft',
    image: 'reading',
    time: '3 min read',
    intro:
      'A draft tells you what you meant to write. Revision asks what the pages are actually doing, and whether those two things have met.',
    sections: [
      [
        'Find a little distance',
        'Leave enough time between drafting and assessment to become curious about the pages again. Read in a different format if that helps. Make notes about where your attention moves before making changes. The first useful task is observation.',
      ],
      [
        'Name the problem before choosing the fix',
        'A reader who suggests removing a scene may be responding to a problem of pace, repetition, or unclear stakes. Ask what produced the response. Several solutions may serve the same need, and the most obvious intervention may not fit the book’s deeper purpose.',
      ],
      [
        'Give a pass one clear purpose',
        'Choose a manageable question for each revision pass. Track a relationship, test the argument, or examine how a chapter begins and ends. Record what changed and why. Revision becomes easier to assess when you can describe the intended effect rather than simply saying the manuscript feels different.',
      ],
    ],
  },
];

export const films = [
  {
    slug: 'the-martian',
    title: 'The Martian',
    author: 'Andy Weir',
    year: '2015',
    genre: 'Sci-Fi',
    director: 'Ridley Scott',
    image: 'space',
    label: 'INGENUITY / ISOLATION / HOPE',
    text: 'A survival narrative becomes a conversation between one resourceful person and an entire planet. The adaptation gives a technical problem an emotional rhythm: attempt, setback, recalculation, and the decision to try again.',
    craft:
      'Notice how procedural detail becomes dramatic action. Information matters because it changes a choice, a risk, or the time available. For a manuscript, the useful question is whether a passage of explanation is also doing narrative work.',
    source: 'https://www.20thcenturystudios.com/movies/the-martian',
    book: 'https://www.penguinrandomhouse.com/books/234102/the-martian-by-andy-weir/',
    trailer: 'https://www.youtube.com/watch?v=ej3ioOneTy8',
  },
  {
    slug: 'dune',
    title: 'Dune',
    author: 'Frank Herbert',
    year: '2021',
    genre: 'Sci-Fi',
    director: 'Denis Villeneuve',
    image: 'desert',
    label: 'POWER / INHERITANCE / DESTINY',
    text: 'A vast imagined world asks what happens when family duty, political ambition, and belief converge. The screen adaptation uses scale, silence, and landscape to give physical form to the pressures surrounding Paul Atreides.',
    craft:
      'Worldbuilding becomes compelling when it changes what a character can do. Read for the relationship between the rules of a setting and the decisions inside it. A convincing world need not be explained all at once.',
    source: 'https://www.legendary.com/film/dune/',
    book: 'https://www.penguinrandomhouse.com/series/AU8/dune/',
    trailer: 'https://www.youtube.com/watch?v=8g18jFHCLXk',
  },
  {
    slug: 'the-godfather',
    title: 'The Godfather',
    author: 'Mario Puzo',
    year: '1972',
    genre: 'Drama',
    director: 'Francis Ford Coppola',
    image: 'city',
    label: 'FAMILY / LOYALTY / POWER',
    text: 'The Corleone family’s private obligations and public violence become inseparable. The adaptation builds its force through scenes in which the language of protection conceals a tightening system of control.',
    craft:
      'A character’s transformation can be measured through repeated situations. Compare the choices a person makes early and late in a story. The familiar setting allows a changed response to carry its own explanation.',
    source: 'https://www.paramount.com/movies/the-godfather',
    book: 'https://www.penguinrandomhouse.com/books/290370/the-godfather-by-mario-puzo/9781101043110/',
    trailer: 'https://www.youtube.com/watch?v=sY1S34973zA',
  },
  {
    slug: 'little-women',
    title: 'Little Women',
    author: 'Louisa May Alcott',
    year: '2019',
    genre: 'Drama',
    director: 'Greta Gerwig',
    image: 'countryside',
    label: 'SISTERHOOD / AMBITION / HOME',
    text: 'The March sisters’ lives are connected through memory, work, and the shifting meaning of home. This adaptation rearranges chronology to place youthful possibility beside the decisions and losses of adulthood.',
    craft:
      'A changed sequence can change a story’s emphasis without changing its events. Consider what the reader knows at each transition, and how a return to an earlier moment gathers meaning from what has followed it.',
    source: 'https://www.sonypictures.com/movies/littlewomen',
    book: 'https://www.gutenberg.org/ebooks/514',
    trailer: 'https://www.youtube.com/watch?v=AST2-4db4ic',
  },
  {
    slug: 'pride-and-prejudice',
    title: 'Pride & Prejudice',
    author: 'Jane Austen',
    year: '2005',
    genre: 'Romance',
    director: 'Joe Wright',
    image: 'countryside',
    label: 'FIRST IMPRESSIONS / SECOND CHANCES',
    text: 'Elizabeth Bennet and Mr. Darcy navigate the distance between social appearance and private feeling. Landscape, movement, and crowded domestic spaces give a visual language to Austen’s changing judgments.',
    craft:
      'A social scene can make personal stakes visible. Watch who is allowed to speak, who is interrupted, and who is watching. Those small arrangements can establish a world more effectively than a paragraph of explanation.',
    source: 'https://www.focusfeatures.com/pride_and_prejudice',
    book: 'https://www.gutenberg.org/ebooks/1342',
    trailer: 'https://www.youtube.com/watch?v=Ur_DIHs92NM',
  },
  {
    slug: 'life-of-pi',
    title: 'Life of Pi',
    author: 'Yann Martel',
    year: '2012',
    genre: 'Adventure',
    director: 'Ang Lee',
    image: 'coast',
    label: 'SURVIVAL / BELIEF / THE OPEN SEA',
    text: 'A boy shares a lifeboat with a tiger, and the ocean becomes a space of danger, beauty, and interpretation. The journey invites attention to both the experience of a story and the act of telling it.',
    craft:
      'A frame narrative asks the reader to think about why an account is being offered. Consider how the setting of a telling changes its meaning, and what a listener brings to the story.',
    source: 'https://www.20thcenturystudios.com/movies/life-of-pi',
    book: 'https://www.yannmartel.com/life-of-pi-book-details',
    trailer: 'https://www.youtube.com/watch?v=9A0p_SJ8eu4',
  },
  {
    slug: 'gone-girl',
    title: 'Gone Girl',
    author: 'Gillian Flynn',
    year: '2014',
    genre: 'Thriller',
    director: 'David Fincher',
    image: 'city',
    label: 'APPEARANCE / NARRATIVE / CONTROL',
    text: 'A disappearance turns a marriage into a contest over the story the public will believe. Competing versions of events reveal how carefully an identity can be composed for an audience.',
    craft:
      'An unreliable account works when it has its own convincing logic. Track which details a narrator emphasizes, explains away, or omits. The eventual shift in understanding should rearrange evidence the reader has already encountered.',
    source: 'https://www.20thcenturystudios.com/movies/gone-girl',
    book: 'https://www.penguinrandomhouse.com/books/196906/gone-girl-special-edition-by-gillian-flynn/9780307588364/',
    trailer: 'https://www.youtube.com/watch?v=2-_-1nJf8Vg',
  },
  {
    slug: 'the-fault-in-our-stars',
    title: 'The Fault in Our Stars',
    author: 'John Green',
    year: '2014',
    genre: 'Young Adult',
    director: 'Josh Boone',
    image: 'reading',
    label: 'CONNECTION / HUMOR / LOVE',
    text: 'Two young people connect through books, humor, and an awareness of uncertainty. The story gives their relationship room to be playful as well as vulnerable.',
    craft:
      'Characters facing difficult circumstances still need particular tastes, disagreements, and ordinary desires. Specificity allows a relationship to carry emotion without reducing a person to a single experience.',
    source: 'https://www.20thcenturystudios.com/movies/the-fault-in-our-stars',
    book: 'https://www.penguinrandomhouse.com/books/299004/the-fault-in-our-stars-by-john-green/',
    trailer: 'https://www.youtube.com/watch?v=9ItBvH5J6ss',
  },
  {
    slug: 'the-hunger-games',
    title: 'The Hunger Games',
    author: 'Suzanne Collins',
    year: '2012',
    genre: 'Young Adult',
    director: 'Gary Ross',
    image: 'architecture',
    label: 'SURVIVAL / SPECTACLE / RESISTANCE',
    text: 'Katniss Everdeen enters a system that turns survival into entertainment. The adaptation makes the difference between an individual experience and its public presentation central to the story.',
    craft:
      'A restrictive premise becomes powerful when it produces difficult choices. Ask how the rules force a character to reveal a value, make a compromise, or risk a relationship.',
    source: 'https://www.lionsgate.com/movies/the-hunger-games',
    book: 'https://www.scholastic.com/newsroom/all-news/press-release/the-hunger-games-by-suzanne-collins.html',
    trailer: 'https://www.youtube.com/watch?v=mfmrPu43DF8',
  },
  {
    slug: 'the-maze-runner',
    title: 'The Maze Runner',
    author: 'James Dashner',
    year: '2014',
    genre: 'Young Adult',
    director: 'Wes Ball',
    image: 'architecture',
    label: 'MYSTERY / MEMORY / ESCAPE',
    text: 'A group of teenagers lives beside a maze whose purpose they do not understand. Each discovery alters the balance between the security of familiar routines and the need to find a way out.',
    craft:
      'Mystery needs movement as well as withheld information. Give each answer a consequence: a changed plan, a new risk, or a disagreement that cannot be avoided.',
    source: 'https://www.20thcenturystudios.com/movies/the-maze-runner',
    book: 'https://www.penguinrandomhouse.com/books/36941/the-maze-runner-by-james-dashner/hardcover/',
    trailer: 'https://www.youtube.com/watch?v=AwwbhhjQ9Xk',
  },
  {
    slug: 'the-lion-the-witch-and-the-wardrobe',
    title: 'The Lion, the Witch and the Wardrobe',
    author: 'C. S. Lewis',
    year: '2005',
    genre: 'Fantasy',
    director: 'Andrew Adamson',
    image: 'countryside',
    label: 'WONDER / COURAGE / ANOTHER WORLD',
    text: 'An ordinary wardrobe opens into a world under an endless winter. The children’s movement into Narnia gives a physical shape to questions about trust, courage, and responsibility.',
    craft:
      'A threshold is a useful narrative device because it makes change visible. Consider what a character brings across it and what becomes impossible to leave behind.',
    source:
      'https://movies.disney.com/the-chronicles-of-narnia-the-lion-the-witch-and-the-wardrobe',
    book: 'https://collins.co.uk/products/9780008752057',
    trailer:
      'https://video.disney.com/watch/chronicles-of-narnia-the-lion-the-witch-and-the-wardrobe-4beb3972825abe2c41e35ee9',
  },
  {
    slug: 'the-great-gatsby',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    year: '2013',
    genre: 'Drama',
    director: 'Baz Luhrmann',
    image: 'city',
    label: 'DESIRE / REINVENTION / THE PAST',
    text: 'Gatsby’s carefully built world of glamour surrounds a desire to recover the past. The adaptation turns social performance into spectacle while keeping longing at the center of the story.',
    craft:
      'A recurring image can become a measure of a character’s desire. Give the image room to change meaning as the reader learns more about what is being pursued.',
    source: 'https://www.warnerbros.com/movies/great-gatsby',
    book: 'https://www.gutenberg.org/ebooks/64317',
    trailer: 'https://www.youtube.com/watch?v=4w8lohkQtbY',
  },
];

export const perspectives = [
  {
    quote: 'I am no bird; and no net ensnares me;',
    author: 'Charlotte Brontë',
    book: 'Jane Eyre',
    context:
      'Chapter XXIII. An excerpt from Jane’s assertion of independence: voice as an act of self-definition.',
    source: 'https://www.gutenberg.org/ebooks/1260',
    number: '01',
  },
  {
    quote: 'There is no enjoyment like reading!',
    author: 'Jane Austen',
    book: 'Pride and Prejudice',
    context:
      'Chapter XI, spoken by Caroline Bingley. Read in context: the scene’s irony complicates the apparent sincerity of the line.',
    source: 'https://www.gutenberg.org/ebooks/1342',
    number: '02',
  },
  {
    quote: 'So we beat on, boats against the current, borne back ceaselessly into the past.',
    author: 'F. Scott Fitzgerald',
    book: 'The Great Gatsby',
    context:
      'The novel’s closing line. An image of movement held in tension with the persistent pull of memory.',
    source: 'https://www.gutenberg.org/ebooks/64317',
    number: '03',
  },
];
