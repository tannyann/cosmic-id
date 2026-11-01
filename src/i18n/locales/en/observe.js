/** English copy for the personality observation prototype. */

export const observe = {
  meta: {
    title: 'COSMIC ID — Observe Your Day Signal',
    description: 'Observe the DAY SIGNAL showing up in you now through 16 everyday scenarios.'
  },
  nav: {
    atlas: 'COSMIC ATLAS',
    legal: 'Legal & Privacy',
    language: 'Change language'
  },
  landing: {
    eyebrow: 'PERSONALITY OBSERVATORY',
    headline: 'You were never meant to end at one type.',
    body: 'Sixteen everyday scenarios reveal the DAY SIGNAL that tends to show up in you right now.',
    start: 'Begin observation',
    resume: 'View my last observation',
    noIdentity: 'No name or birth date required',
    age: 'For ages 18+ · about 2–3 minutes',
    sampleTitle: 'There is more than one way to shine',
    methodTitle: 'What does this observe?',
    methodBody: 'It looks at how you relate, when you begin to move, how you make sense of information, and how you meet change across four continuous vectors. It is not a test that fixes your personality, but one lens for reflection and conversation.',
    privacy: 'Your answers are calculated in this browser. Raw answers are not stored or sent.',
    atlasLead: 'Looking for the original 19 stories from your birth date?'
  },
  quiz: {
    eyebrow: 'DAY SIGNAL OBSERVATION',
    count: (current, total) => `${current} / ${total}`,
    progress: (current, total) => `Question ${current} of ${total}`,
    prompt: 'Choose the position that feels closer to you now',
    scale: ['Much closer to left', 'A little left', 'Both show up', 'A little right', 'Much closer to right'],
    back: 'Back',
    next: 'Next',
    reveal: 'Observe my result',
    skip: 'Skip this one',
    insufficientTitle: 'We need a little more to observe',
    insufficientBody: 'Answer at least eight questions to see a DAY SIGNAL. It is fine to skip any scenario that does not fit.',
    continue: 'Return to questions'
  },
  questions: {
    'initiation-1': { prompt: 'When plans with friends are still undecided', left: 'I put forward the first idea', right: 'I read the room, then suggest something' },
    'initiation-2': { prompt: 'When I open a new app or pick up an unfamiliar tool', left: 'I watch or read how it works first', right: 'I learn by trying it immediately' },
    'initiation-3': { prompt: 'When a conversation falls quiet for a moment', left: 'I leave room for the other person', right: 'I introduce a new topic' },
    'initiation-4': { prompt: 'When a small misunderstanding happens', left: 'I reach out early to get things moving', right: 'I sort out my feelings and words first' },
    'resonance-1': { prompt: 'When I notice a friend is feeling low', left: 'I stay emotionally close and think with them', right: 'I protect their space until they want to talk' },
    'resonance-2': { prompt: 'When a group is split on a decision', left: 'I state the standard I believe makes sense', right: 'I look for something everyone can accept' },
    'resonance-3': { prompt: 'When I meet someone for the first time', left: 'I adjust to their pace', right: 'I keep my usual pace' },
    'resonance-4': { prompt: 'When I work with someone else', left: 'We focus separately and sync when needed', right: 'I like to share progress often' },
    'sensemaking-1': { prompt: 'When I learn something new', left: 'I want examples and steps first', right: 'I want the big picture and meaning first' },
    'sensemaking-2': { prompt: 'After finishing a film or story', left: 'I think about its hidden themes and symbols', right: 'I replay memorable scenes and details' },
    'sensemaking-3': { prompt: 'When I work through a problem', left: 'I build from facts I can check now', right: 'I begin with possibilities not yet visible' },
    'sensemaking-4': { prompt: 'When I choose a gift for someone', left: 'I choose something with meaning only we share', right: 'I choose something genuinely useful' },
    'motion-1': { prompt: 'When a method is already working well', left: 'I refine it little by little', right: 'I try a new way to change the flow' },
    'motion-2': { prompt: 'When planning a trip', left: 'I leave plenty of room to change course', right: 'I make a plan I can rely on' },
    'motion-3': { prompt: 'When I think about what makes me “me”', left: 'I believe there is a core that remains', right: 'I am allowed to become different versions of myself' },
    'motion-4': { prompt: 'In my room or workspace', left: 'I rearrange things to match the moment', right: 'I grow a familiar setup over time' }
  },
  vectors: {
    initiation: { name: 'Initiation', negative: 'Receive', positive: 'Initiate' },
    resonance: { name: 'Resonance', negative: 'Boundary', positive: 'Attune' },
    sensemaking: { name: 'Sensemaking', negative: 'Concrete', positive: 'Symbolic' },
    motion: { name: 'Motion', negative: 'Stabilize', positive: 'Transform' }
  },
  result: {
    eyebrow: 'YOUR COSMIC PASSPORT',
    observed: 'Your observed DAY SIGNAL',
    keywords: 'SIGNALS',
    vectors: 'Four observation vectors',
    details: 'How this signal can appear',
    visible: 'What others may notice',
    strength: 'When it becomes a strength',
    cost: 'When it becomes too strong',
    experiment: 'A small observation experiment',
    adjacent: type => `Adjacent signal: ${type}`,
    boundary: 'Your result sits near the boundary between two signals. Both may appear in different settings.',
    provisional: 'You answered fewer questions, so this observation is provisional.',
    note: 'This is not a verdict on your personality. It is one pattern visible in your answers today.',
    restart: 'Observe again',
    delete: 'Delete this result from my device',
    deleted: 'The saved result was deleted',
    nightEyebrow: 'NEXT OBSERVATION',
    nightTitle: 'NIGHT GRAVITY',
    nightBody: 'The next layer explores the needs and values beneath similar actions. It will follow after this DAY SIGNAL entry has been tested.',
    atlas: 'Enter COSMIC ATLAS'
  },
  share: {
    title: 'Share your Cosmic Passport',
    body: 'Choose a format and save it as it appears. Your name and birth date are never included.',
    story: 'Story',
    feed: 'Feed',
    x: 'X',
    save: 'Save image',
    native: 'Share',
    copy: 'Copy caption',
    copied: 'Caption copied',
    failed: 'The share image could not be created',
    cardEyebrow: 'COSMIC ID / DAY SIGNAL',
    cardCta: 'What is your signal?',
    caption: type => `My DAY SIGNAL is ${type}. What is yours?\n#COSMICID #DAYSIGNAL`
  },
  types: {
    torch: {
      name: 'TORCH',
      ja: 'The Igniter',
      tagline: 'You create the first warmth where nothing has moved yet.',
      keywords: ['INITIATE', 'ENERGIZE'],
      visible: 'Others may see you as quick to respond and ready to create the first step.',
      strength: 'Starting, encouraging, and carrying energy into a room that could not move.',
      cost: 'You may set the pace before everyone else has had time to arrive.',
      experiment: 'Before beginning, wait for one other person’s response.'
    },
    prism: {
      name: 'PRISM',
      ja: 'The Reframer',
      tagline: 'You pass a different light through a familiar world.',
      keywords: ['REFRAME', 'IMAGINE'],
      visible: 'Others may notice how metaphors, ideas, and new angles move through your conversations.',
      strength: 'Reframing, creativity, and meaning-making help you reveal overlooked possibilities.',
      cost: 'Adding more possibilities can make it difficult to land on one conclusion.',
      experiment: 'Choose one interpretation to live with, just for today.'
    },
    bridge: {
      name: 'BRIDGE',
      ja: 'The Connector',
      tagline: 'You create a path between distant people and ideas.',
      keywords: ['CONNECT', 'TRANSLATE'],
      visible: 'Others may see how naturally you find common ground and connect people.',
      strength: 'Translation, mediation, and collaboration create conversations across differences.',
      cost: 'Your own position can fade while you work to connect everyone else.',
      experiment: 'Name your own shore before building the bridge.'
    },
    harbor: {
      name: 'HARBOR',
      ja: 'The Keeper',
      tagline: 'You make a quiet place where people can safely return.',
      keywords: ['STEADY', 'HOLD'],
      visible: 'Others may experience you as unhurried and able to make a space feel safe.',
      strength: 'Stability, acceptance, and continuity help relationships and habits grow over time.',
      cost: 'You may quietly carry weight that was never yours to hold.',
      experiment: 'Choose one thing you do not need to protect.'
    },
    compass: {
      name: 'COMPASS',
      ja: 'The Navigator',
      tagline: 'You find a direction that can be followed through uncertainty.',
      keywords: ['DIRECT', 'STRUCTURE'],
      visible: 'Others may look to you to organize confusion and point toward a next step.',
      strength: 'Judgment, structure, and responsibility turn complexity into an actionable path.',
      cost: 'Closing uncertainty quickly can shorten someone else’s time to explore.',
      experiment: 'Leave one thing deliberately unknown before deciding.'
    },
    echo: {
      name: 'ECHO',
      ja: 'The Listener',
      tagline: 'You receive what is present before it becomes words.',
      keywords: ['LISTEN', 'SENSE'],
      visible: 'Others may notice how finely you receive shifts in atmosphere and emotion.',
      strength: 'Listening, empathy, and sensitivity protect meanings that have not found words yet.',
      cost: 'The boundary between another person’s feelings and your own can become thin.',
      experiment: 'Pause once to ask whose feeling this is.'
    },
    comet: {
      name: 'COMET',
      ja: 'The Catalyst',
      tagline: 'You bring new speed to an orbit that has stopped moving.',
      keywords: ['SHIFT', 'EXPLORE'],
      visible: 'Others may see you bring fresh stimulus and motion into a stagnant situation.',
      strength: 'Change, courage, and momentum open choices where none seemed available.',
      cost: 'The force of change can exhaust both you and the people moving with you.',
      experiment: 'Before changing things, choose one thing worth keeping.'
    },
    lens: {
      name: 'LENS',
      ja: 'The Observer',
      tagline: 'You find the larger outline inside overlooked details.',
      keywords: ['OBSERVE', 'CLARIFY'],
      visible: 'Others may see you study details and structures before reaching a conclusion.',
      strength: 'Insight, precision, and attention help you find the important shape inside a small clue.',
      cost: 'You may wait until everything is clear before letting your thinking be seen.',
      experiment: 'Share one observation before it feels complete.'
    }
  }
};
