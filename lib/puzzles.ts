// lib/puzzles.ts
//
// Prophecy Puzzle's core content model.
// Each "chain" is a themed sequence of riddles, framed as mystical readings.
// Solving a puzzle (picking the correct option) unlocks the next reading in the chain.

export type ChainCategory =
  | "destiny"
  | "love"
  | "wealth"
  | "warning"
  | "blessing";

export type PuzzleOption = {
  id: string; // "a" | "b" | "c" | "d"
  text: string;
};

export type Puzzle = {
  id: string; // e.g. "destiny-1"
  chain: ChainCategory;
  order: number; // 1-based position within the chain
  title: string;
  mysticalIntro: string; // atmosphere/flavor before the riddle is spoken
  riddle: string; // the riddle itself
  options: PuzzleOption[];
  correctOptionId: string;
  successText: string; // revealed once solved — continues the chain's lore
  failText: string; // shown on a wrong guess, invites another attempt
  omen: string;
};

export const chainMeta: Record<
  ChainCategory,
  {
    label: string;
    symbol: string;
    color: string;
    glow: string;
    description: string;
  }
> = {
  destiny: {
    label: "The Threshold Path",
    symbol: "☽",
    color: "#a855f7",
    glow: "rgba(168,85,247,0.6)",
    description:
      "Five riddles mark the road between who you were and who you are becoming.",
  },
  love: {
    label: "The Red Thread",
    symbol: "♡",
    color: "#e879f9",
    glow: "rgba(232,121,249,0.6)",
    description:
      "Trace the invisible thread that binds hearts across distance and time.",
  },
  wealth: {
    label: "The Merchant's Trial",
    symbol: "✦",
    color: "#f59e0b",
    glow: "rgba(245,158,11,0.6)",
    description:
      "Abundance favours those who can read its hidden signs. Prove you can.",
  },
  warning: {
    label: "The Watching Eye",
    symbol: "⚠",
    color: "#f97316",
    glow: "rgba(249,115,22,0.6)",
    description:
      "Not every fortune is gentle. These riddles ask you to see clearly.",
  },
  blessing: {
    label: "The Open Hand",
    symbol: "✧",
    color: "#34d399",
    glow: "rgba(52,211,153,0.6)",
    description:
      "A chain of gratitude, each link revealed only once the last is understood.",
  },
};

export const puzzles: Puzzle[] = [
  // ───────────────────────── DESTINY ─────────────────────────
  {
    id: "destiny-1",
    chain: "destiny",
    order: 1,
    title: "A Door Ajar",
    mysticalIntro:
      "The threads of fate converge on your path tonight. Before the door opens, it asks you a question.",
    riddle:
      "I am taken before you can see me, and I am the only proof you were ever there. What am I?",
    options: [
      { id: "a", text: "A Footprint" },
      { id: "b", text: "A Photograph" },
      { id: "c", text: "A Shadow" },
      { id: "d", text: "A Memory" },
    ],
    correctOptionId: "a",
    successText:
      "Correct. The door swings inward on silent hinges. Fate's greatest movements often enter through the side door, wearing ordinary clothes — and you have just proven you notice the unremarkable. That is the first gift a seeker must carry.",
    failText:
      "The door does not move. Whatever leaves a trace before you ever see it has already been left behind you — look again at what you walk away from.",
    omen: "Crows gathering in unusual numbers tonight are a favourable sign. Do not shoo them away.",
  },
  {
    id: "destiny-2",
    chain: "destiny",
    order: 2,
    title: "The Phoenix Thread",
    mysticalIntro:
      "Something that seemed like an ending was secretly a becoming. The flame at the centre of the path will not speak until you answer it.",
    riddle:
      "I die in light and am reborn in darkness, only to die again at the first light of dawn. What am I?",
    options: [
      { id: "a", text: "A Star" },
      { id: "b", text: "A Candle Flame" },
      { id: "c", text: "A Dream" },
      { id: "d", text: "A Phoenix" },
    ],
    correctOptionId: "b",
    successText:
      "Correct. The flame steadies and burns gold. The phoenix does not choose to burn — but it chooses what it becomes in the burning. What you are choosing to become, in your quietest moments, is already shaping the path ahead.",
    failText:
      "The flame gutters but does not answer. Think of what lives only by night and surrenders itself each morning without protest.",
    omen: "A bird flying toward you and veering sharply upward is the phoenix's signature — watch for it.",
  },
  {
    id: "destiny-3",
    chain: "destiny",
    order: 3,
    title: "The Cartographer's Dream",
    mysticalIntro:
      "You have been following a map drawn by someone else. The cartographer's ghost will only step aside if you answer truly.",
    riddle:
      "I have cities, yet no houses stand in them. I have forests, yet no trees grow there. I have rivers, yet not one drop of water. What am I?",
    options: [
      { id: "a", text: "A Dream" },
      { id: "b", text: "A Globe" },
      { id: "c", text: "A Map" },
      { id: "d", text: "A Painting" },
    ],
    correctOptionId: "c",
    successText:
      "Correct. The cartographer folds the old map and hands you a blank page instead. The territory of your true life cannot be charted in advance — it is made by walking. You are permitted, now, to draw your own.",
    failText:
      "The cartographer shakes his head slowly. What you hold in your hands when you are lost is flat, paper-thin, and entirely without water.",
    omen: "A moth drawn to light in an unexpected place marks the night your direction becomes clear.",
  },
  {
    id: "destiny-4",
    chain: "destiny",
    order: 4,
    title: "The Loom and the Thread",
    mysticalIntro:
      "The Fates do not cut threads carelessly. What feels like tangling is the loom making something intricate. It tests your eye before it shows you the weave.",
    riddle: "The more of me you take, the more you leave behind. What am I?",
    options: [
      { id: "a", text: "Time" },
      { id: "b", text: "Memories" },
      { id: "c", text: "A Thread" },
      { id: "d", text: "Footsteps" },
    ],
    correctOptionId: "d",
    successText:
      "Correct. The loom slows, and for a moment you see the whole pattern — not a tangle, but a tapestry with deliberate shadow and deliberate light. The tapestry of a life with no shadow has no dimension. Yours is becoming three-dimensional.",
    failText:
      "The shuttle stalls mid-pass. Consider what marks the ground only as you move further from where you started.",
    omen: "A spider weaving its web undisturbed nearby is an omen of careful, beautiful creation.",
  },
  {
    id: "destiny-5",
    chain: "destiny",
    order: 5,
    title: "Crossing the Threshold",
    mysticalIntro:
      "Every mythology carries the same story: a hero who must leave the familiar world to find what they truly are. The threshold itself asks the next question of this path.",
    riddle:
      "I have no body, but I come alive on the wind, and I always answer — but only ever with your own voice. What am I?",
    options: [
      { id: "a", text: "A Ghost" },
      { id: "b", text: "An Echo" },
      { id: "c", text: "A Whisper" },
      { id: "d", text: "A Shadow" },
    ],
    correctOptionId: "b",
    successText:
      "Correct. The threshold opens without a sound. You have crossed it before you noticed — most real thresholds don't feel dramatic. The life waiting on the other side has been patient. It simply knew you were coming. But a threshold crossed is only the beginning of the room beyond it.",
    failText:
      "Silence answers instead. Listen for what calls back to you from a canyon, exactly as you sent it.",
    omen: "The first sunrise you witness after this crossing carries a particular colour. Remember it — it is yours.",
  },
  {
    id: "destiny-6",
    chain: "destiny",
    order: 6,
    title: "The Labyrinth's Centre",
    mysticalIntro:
      "Beyond the threshold lies a spiral path, not a maze — there is only one way through, and it is the way that doubles back on itself before it arrives anywhere. The centre will not be reached by force.",
    riddle:
      "The only way to reach my centre is to first walk away from it. What am I?",
    options: [
      { id: "a", text: "A Spiral" },
      { id: "b", text: "A Mountain" },
      { id: "c", text: "A Maze" },
      { id: "d", text: "A River" },
    ],
    correctOptionId: "a",
    successText:
      "Correct. The path curves inward at last. What looked like the wrong direction was, the entire time, the only direction that actually led anywhere. Trust the doubling-back. It is not lost time — it is the shape the path was always going to take.",
    failText:
      "The path resists. A maze has many wrong turns; this has only one true one, and it bends away before it bends back.",
    omen: "Walking in a literal circle — around a block, a room, a garden — without meaning to is the spiral acknowledging itself.",
  },
  {
    id: "destiny-7",
    chain: "destiny",
    order: 7,
    title: "The Weight of the Unchosen",
    mysticalIntro:
      "Every path taken leaves behind a thousand paths un-taken, and they do not vanish — they linger at the edge of the road like quiet witnesses. Name what they become, and they will finally let you pass.",
    riddle:
      "I am made of every choice you didn't make, yet I weigh nothing and can be carried forever without tiring you, if you simply stop holding me. What am I?",
    options: [
      { id: "a", text: "Guilt" },
      { id: "b", text: "Regret" },
      { id: "c", text: "What-ifs" },
      { id: "d", text: "Grief" },
    ],
    correctOptionId: "c",
    successText:
      "Correct. The quiet witnesses at the roadside bow and step back into the trees. Every unchosen path was a life you also would have loved, in its own way — that is not a tragedy, it is proof you had real choices. Walk on without needing to mourn the roads that were never going to be walked.",
    failText:
      "The witnesses remain in your way. Think of the lighter cousin of regret — the one that asks questions rather than assigns blame.",
    omen: "Passing a fork in a literal road and feeling a pull toward the unchosen direction is this riddle made physical. Notice it, then keep walking your own road.",
  },
  {
    id: "destiny-8",
    chain: "destiny",
    order: 8,
    title: "The Mask and the Face",
    mysticalIntro:
      "Somewhere along this path you began wearing something for the comfort of others that no longer fits the person underneath it. The path will not widen until you name what you have been wearing.",
    riddle:
      "I am put on so easily that you may have forgotten you are wearing me at all, and I show the world an expression that isn't always the one underneath. What am I?",
    options: [
      { id: "a", text: "A Mask" },
      { id: "b", text: "A Smile" },
      { id: "c", text: "A Costume" },
      { id: "d", text: "A Disguise" },
    ],
    correctOptionId: "a",
    successText:
      "Correct. The mask loosens at the edges, and beneath it your own face is, if anything, more interesting than the one you'd been presenting. Destiny does not arrive for the performance — it arrives for the person underneath it. You are allowed to take it off, slowly, with whoever has earned the right to see you.",
    failText:
      "The face beneath stays hidden. Think of the thinnest, most universally worn covering — the one that can be put on in a single instant, for an audience of one or a hundred.",
    omen: "Catching your own unguarded expression in a mirror or window — the one you didn't arrange — is the face beneath the mask, briefly visible.",
  },
  {
    id: "destiny-9",
    chain: "destiny",
    order: 9,
    title: "The Door That Was Never Locked",
    mysticalIntro:
      "You have walked the full length of this path, past thresholds, spirals, unchosen roads, and the mask you finally set down. One door remains, and the final question is the simplest of all.",
    riddle:
      "I have stood before you this entire journey, and the only thing that ever kept me closed was the belief that I was. What am I?",
    options: [
      { id: "a", text: "A Locked Door" },
      { id: "b", text: "An Open Door" },
      { id: "c", text: "A Hidden Door" },
      { id: "d", text: "A Painted Door" },
    ],
    correctOptionId: "b",
    successText:
      "Correct. The door swings open at the lightest touch, and beyond it is not a grand revelation but simply your life, exactly as it already is — except now you can see it clearly, without the threshold dramatics you arrived expecting. Destiny was never a place you were walking toward. It was the walking itself, done with open eyes. The Path of Destiny is complete.",
    failText:
      "The door does not move, though nothing holds it shut. Think of what you've been treating as locked, this whole journey, without ever actually trying the handle.",
    omen: "Finding a door, gate, or passage unexpectedly open when you assumed it would be locked is destiny's final, gentle joke. Walk through it.",
  },

  // ───────────────────────── LOVE ─────────────────────────
  {
    id: "love-1",
    chain: "love",
    order: 1,
    title: "Hearts Entangled",
    mysticalIntro:
      "Venus charts a course through your heart tonight. Before she shows you anything, she asks you to name what cannot be held, only felt.",
    riddle:
      "Two hearts can beat as one through me, yet I have no shape, no weight, and cannot be held in any hand. What am I?",
    options: [
      { id: "a", text: "A Ribbon" },
      { id: "b", text: "A Promise" },
      { id: "c", text: "A Bond" },
      { id: "d", text: "A Thread" },
    ],
    correctOptionId: "c",
    successText:
      "Correct. Venus inclines her head. First, there is a reconciliation required between you and your own heart — and you have just shown you understand connection that needs no object to be real. A space opens. The universe cannot help but fill it.",
    failText:
      "Venus waits, unmoved. Think of the word for what holds two people together with nothing physical at all.",
    omen: "The scent of something floral when there are no flowers nearby blesses this reading.",
  },
  {
    id: "love-2",
    chain: "love",
    order: 2,
    title: "The Mirror Pool",
    mysticalIntro:
      "Every great love is also a mirror. The pool will only show your reflection once you have named what it is.",
    riddle:
      "The more closely you look at me, the more clearly you see yourself. What am I?",
    options: [
      { id: "a", text: "A Window" },
      { id: "b", text: "A Mirror" },
      { id: "c", text: "A Portrait" },
      { id: "d", text: "A Pool of Water" },
    ],
    correctOptionId: "b",
    successText:
      "Correct. The surface stills and shows you something astonishing. The qualities you most admire in another are qualities you carry and may not yet see in yourself. Begin embodying what you love, instead of only searching for it.",
    failText:
      "The pool only ripples. What hangs on a wall and gives back exactly what you bring to it?",
    omen: "A reflection catching your eye unexpectedly — in glass, in water — confirms the mirror's message.",
  },
  {
    id: "love-3",
    chain: "love",
    order: 3,
    title: "The Red Thread",
    mysticalIntro:
      "The old legend says those meant to find each other are tied at birth by an invisible cord. It tangles, it stretches — but name it correctly, and it will not let go.",
    riddle:
      "I am invisible. I never truly break, though I may stretch across years and oceans. Old legends say I bind two souls who are meant to meet. What am I?",
    options: [
      { id: "a", text: "Memory" },
      { id: "b", text: "Time" },
      { id: "c", text: "A Promise" },
      { id: "d", text: "Fate" },
    ],
    correctOptionId: "d",
    successText:
      "Correct. The thread pulls taut, glowing faintly red in the dark. If a person keeps returning to your thoughts, your dreams, the strange recurrence of their name — pay attention. The thread is pulling. It is asking you not to ignore it.",
    failText:
      "The thread goes slack. Think of the word for what was decided for two people long before they ever met.",
    omen: "Something red appearing unexpectedly three times in a single day confirms the thread is active.",
  },
  {
    id: "love-4",
    chain: "love",
    order: 4,
    title: "After the Storm",
    mysticalIntro:
      "You have weathered something. The sky will not clear until you can name what only appears after the rain has already fallen.",
    riddle:
      "I appear only after tears have fallen from the sky, and I vanish the moment you reach to hold me. What am I?",
    options: [
      { id: "a", text: "Sunlight" },
      { id: "b", text: "A Rainbow" },
      { id: "c", text: "A Cloud" },
      { id: "d", text: "A Reflection" },
    ],
    correctOptionId: "b",
    successText:
      "Correct. Colour spreads across the horizon. The stars do not celebrate your suffering — but they do see what it has made of you: softer where you were once defended, clearer about what you need. That is not hardness. That is discernment.",
    failText:
      "The sky stays grey. What arcs across it, brilliant and fleeting, only once the storm has passed?",
    omen: "A rainbow appearing when you did not expect it heralds the clearing after your storm.",
  },
  {
    id: "love-5",
    chain: "love",
    order: 5,
    title: "The Twin Flames",
    mysticalIntro:
      "There are people we meet and feel an impossible familiarity with, as if the introduction were a formality both souls had forgotten was necessary. Name what connects two such flames, and the path continues toward you.",
    riddle:
      "Two flames, lit from entirely different sources, that burn as though they share the very same fire — what is this called?",
    options: [
      { id: "a", text: "Coincidence" },
      { id: "b", text: "Magic" },
      { id: "c", text: "Recognition" },
      { id: "d", text: "Luck" },
    ],
    correctOptionId: "c",
    successText:
      "Correct. The two flames bend toward each other across the dark. The soul has a longer memory than the mind. What feels like acceleration is simply a relationship that has been preparing itself for this lifetime. Breathe into it, not away from it.",
    failText:
      "The flames flicker apart. Think of the word for instantly knowing something — or someone — you have never technically met.",
    omen: "Two flames from separate sources burning toward each other is the ancient sign of twin recognition.",
  },
  {
    id: "love-6",
    chain: "love",
    order: 6,
    title: "The Garden Untended",
    mysticalIntro:
      "Recognition is only the planting. What grows afterward depends on something far less romantic and far more daily. The garden gate will not open until you name the unglamorous work of staying.",
    riddle:
      "I am not won once, but earned again every single day, in small unremarkable acts no one applauds. What am I?",
    options: [
      { id: "a", text: "Devotion" },
      { id: "b", text: "Passion" },
      { id: "c", text: "Romance" },
      { id: "d", text: "Chemistry" },
    ],
    correctOptionId: "a",
    successText:
      "Correct. The gate opens onto a garden that is, admittedly, a little overgrown — but every overgrown garden was once simply unattended, not unloved. Grand gestures make good stories; quiet consistency makes a good life. Tend to what you have with the same care you'd give something new.",
    failText:
      "The gate stays shut. Think of the word for love practised as a verb, on ordinary Tuesdays, long after the fireworks have gone quiet.",
    omen: "Noticing a plant someone has clearly tended for years, unglamorously, without an audience, is the garden's blessing on this question.",
  },
  {
    id: "love-7",
    chain: "love",
    order: 7,
    title: "The Locked Diary",
    mysticalIntro:
      "There is a page in you that has never been shown to anyone, kept closed out of an old fear that it would be too much, too strange, or too tender to survive being seen. Name the key, and the diary opens.",
    riddle:
      "I am the only thing that turns a locked diary into a shared one, and I cannot be taken — only given, freely, at real risk. What am I?",
    options: [
      { id: "a", text: "Trust" },
      { id: "b", text: "Time" },
      { id: "c", text: "Vulnerability" },
      { id: "d", text: "Honesty" },
    ],
    correctOptionId: "c",
    successText:
      "Correct. The lock springs open with a small, almost embarrassing click — as if it had never really needed much force at all. The version of you that's afraid to be fully seen is also the version most worth seeing. The right person will not flinch at the unedited pages. Let them read a few.",
    failText:
      "The lock holds. Think of the word for the deliberate, uncomfortable act of letting someone see you before you're sure they'll like what they see.",
    omen: "An unplanned, unguarded confession slipping out of you in conversation is the diary opening itself, slightly, before you were ready.",
  },
  {
    id: "love-8",
    chain: "love",
    order: 8,
    title: "The Tide That Returns",
    mysticalIntro:
      "Every real connection has its low tides — moments of distance that feel, in the dark, like permanent loss. The shoreline will not be still until you name what the sea always, eventually, does.",
    riddle:
      "I pull away from the shore with what looks like finality, and yet I have never once, in all of history, failed to come back. What am I?",
    options: [
      { id: "a", text: "The Moon" },
      { id: "b", text: "The Tide" },
      { id: "c", text: "A Wave" },
      { id: "d", text: "The Wind" },
    ],
    correctOptionId: "b",
    successText:
      "Correct. The water rushes back over the sand, exactly as it always has. A season of distance in a relationship — a quiet patch, a misunderstanding still unresolved — is not proof the connection is ending. Low tide is not the absence of the sea. Trust the rhythm, even in the pulling-away part of it.",
    failText:
      "The shoreline stays bare. Think of what governs the sea's coming and going, with a faithfulness the sea itself seems to have no say in.",
    omen: "Standing at any shoreline, real or remembered, and watching the water's predictable retreat and return is this riddle's living proof.",
  },
  {
    id: "love-9",
    chain: "love",
    order: 9,
    title: "The Name Beneath the Name",
    mysticalIntro:
      "You have walked the entire Red Thread now — recognition, devotion, vulnerability, the tide's faithful return. One truth remains, the quietest and most foundational of all the love this path has shown you.",
    riddle:
      "Before I can be given to another, I must first, however imperfectly, be given to myself. What am I?",
    options: [
      { id: "a", text: "Confidence" },
      { id: "b", text: "Love" },
      { id: "c", text: "Forgiveness" },
      { id: "d", text: "Acceptance" },
    ],
    correctOptionId: "b",
    successText:
      "Correct. The thread, traced all the way back, leads not to another person but to your own chest — it was always tied there first. Every other flame on this path was only ever capable of meeting you as far as you had already met yourself. That is not a disappointing answer. It is the most generous one a riddle has ever given you. The Path of Love is complete.",
    failText:
      "The thread loops back, unfinished. Think of the word for the very thing this entire path has been quietly, patiently teaching you to offer — starting with the one person you've perhaps offered it to least.",
    omen: "Catching yourself, unprompted, being gentle with your own reflection is the final sign that this path has done its work.",
  },

  // ───────────────────────── WEALTH ─────────────────────────
  {
    id: "wealth-1",
    chain: "wealth",
    order: 1,
    title: "Coins of Light",
    mysticalIntro:
      "Gold stirs in the river of your fortune. Before it reaches you, the river asks what cannot be bought, yet is worth more than money to those who lack it.",
    riddle:
      "I am not gold, yet I am treasured most by those who have little of me. I cost nothing to spend, yet buy you time itself. What am I?",
    options: [
      { id: "a", text: "Trust" },
      { id: "b", text: "Wisdom" },
      { id: "c", text: "Patience" },
      { id: "d", text: "Luck" },
    ],
    correctOptionId: "c",
    successText:
      "Correct. The river brightens. A financial shift approaches — not sudden wealth, but a slow rebalancing, like a scale finding its level. Something you planted long ago is about to yield. The universe does not forget what you planted; it simply has its own growing season.",
    failText:
      "The coins sink back beneath the surface. Think of the virtue every elder insists you'll need before the reward arrives.",
    omen: "Finding a coin in an unexpected place within three days confirms this fortune is moving toward you.",
  },
  {
    id: "wealth-2",
    chain: "wealth",
    order: 2,
    title: "The Merchant's Wind",
    mysticalIntro:
      "There is a difference between chasing wealth and allowing it. The merchant's sail will not catch until you name what fills it for free.",
    riddle:
      "I fill your sails without being seen, and I cost you nothing to use — yet without me, even the strongest ship goes nowhere. What am I?",
    options: [
      { id: "a", text: "Effort" },
      { id: "b", text: "Wind" },
      { id: "c", text: "Faith" },
      { id: "d", text: "Luck" },
    ],
    correctOptionId: "b",
    successText:
      "Correct. The sail snaps taut and the ship surges forward. The merchant who reads the wind does not fight it — they set their sails to use it. A current is shifting in your favour now. Present yourself clearly, and trust that what you bring to the table has value, even in rooms that haven't recognised it yet.",
    failText:
      "The sail hangs limp. Think of what an old sailor watches for before ever raising anchor.",
    omen: "The smell of rain on dry earth is an ancient omen of incoming abundance.",
  },
  {
    id: "wealth-3",
    chain: "wealth",
    order: 3,
    title: "The Alchemist's Promise",
    mysticalIntro:
      "Alchemy was never really about metal. The furnace will not light until you name the only force patient enough to turn lead into gold.",
    riddle:
      "Slowly, and without anyone watching, I turn even the hardest stone into something else entirely. No furnace burns hotter than I do — given enough of me. What am I?",
    options: [
      { id: "a", text: "Time" },
      { id: "b", text: "Effort" },
      { id: "c", text: "Skill" },
      { id: "d", text: "Money" },
    ],
    correctOptionId: "a",
    successText:
      "Correct. The furnace blazes to life. You possess a raw material — a skill, an insight, an experience — that others would pay dearly for if it were properly refined. The work now is not to chase new opportunities, but to deepen your mastery of what you already hold. What you know better than almost anyone is your gold.",
    failText:
      "The furnace stays cold. Consider what erodes mountains into sand, given enough of itself.",
    omen: "A dream involving fire that does not burn — only illuminates — is the alchemist's blessing upon your work.",
  },
  {
    id: "wealth-4",
    chain: "wealth",
    order: 4,
    title: "The Buried Chest",
    mysticalIntro:
      "Pirates buried treasure not to lose it, but to keep it safe until the right time. The chest will not open until you name what time alone makes more valuable.",
    riddle:
      "The longer I sit forgotten, the more precious I become when finally rediscovered — though I was placed there, deliberately, by you. What am I?",
    options: [
      { id: "a", text: "A Forgotten Skill" },
      { id: "b", text: "An Old Photograph" },
      { id: "c", text: "A Lost Letter" },
      { id: "d", text: "A Buried Stone" },
    ],
    correctOptionId: "a",
    successText:
      "Correct. The chest creaks open, and inside is exactly what you set aside during a difficult period. Whatever you shelved when life demanded too much: it is still there. The 'right time' you were waiting for is not some future condition of perfect readiness. It is now, imperfect and ready enough.",
    failText:
      "The lock holds firm. Think of the talent you once practised diligently, then quietly let go of.",
    omen: "Uncovering something you thought you'd lost — a key, a photo, a note — points to the buried treasure awaiting you.",
  },
  {
    id: "wealth-5",
    chain: "wealth",
    order: 5,
    title: "Seeds in Winter Ground",
    mysticalIntro:
      "There are seasons of dormancy that look, from the outside, indistinguishable from failure. Name what is growing in the cold and dark, and the river of fortune carries you onward.",
    riddle:
      "All winter I show no sign of life above the frost, yet beneath the surface I am already becoming something far greater. What am I?",
    options: [
      { id: "a", text: "A Stone" },
      { id: "b", text: "A Seed" },
      { id: "c", text: "A Root" },
      { id: "d", text: "A Bulb" },
    ],
    correctOptionId: "b",
    successText:
      "Correct. The frost cracks, and the first green shoot breaks through. The absence of visible results does not mean the absence of progress. What you are building in the unseen is preparing something that will break the surface when the season turns. It always turns.",
    failText:
      "Nothing stirs beneath the ground yet. Think of the smallest thing a gardener plants, trusting what they cannot yet see.",
    omen: "A plant nearby putting out an unexpected new shoot is a sign of your hidden growth surfacing.",
  },
  {
    id: "wealth-6",
    chain: "wealth",
    order: 6,
    title: "The Ledger of Enough",
    mysticalIntro:
      "Before more can arrive, the merchant insists on auditing what you already believe about what you have. The ledger will not balance until you name the quiet thief that empties every account, regardless of its size.",
    riddle:
      "I can make a fortune feel like nothing and a small sum feel like a curse, simply by comparing it to someone else's. What am I?",
    options: [
      { id: "a", text: "Envy" },
      { id: "b", text: "Comparison" },
      { id: "c", text: "Greed" },
      { id: "d", text: "Ambition" },
    ],
    correctOptionId: "b",
    successText:
      "Correct. The merchant closes the old ledger and opens a fresh one, this time with only your own columns in it. Wealth measured against another's is a number that will never sit still long enough to feel like enough. Measured against your own past, it is already moving in the right direction.",
    failText:
      "The ledger refuses to balance. Think of the act of holding your own total up against someone else's, and feeling poorer for the holding.",
    omen: "Catching yourself mid-comparison and consciously letting it go is the ledger quietly rebalancing in your favour.",
  },
  {
    id: "wealth-7",
    chain: "wealth",
    order: 7,
    title: "The Toll Bridge",
    mysticalIntro:
      "Every true gain in this life has, somewhere, a toll attached — not a punishment, simply a fair exchange. The bridge keeper will not lower the gate until you name what most people try, and fail, to avoid paying.",
    riddle:
      "I must be paid before almost anything worth having is granted passage, and the ones who refuse to pay me are the ones who stay forever on the near side of the bridge. What am I?",
    options: [
      { id: "a", text: "Money" },
      { id: "b", text: "Sacrifice" },
      { id: "c", text: "Risk" },
      { id: "d", text: "Discomfort" },
    ],
    correctOptionId: "c",
    successText:
      "Correct. The gate lifts, and the bridge keeper waves you through without further ceremony. Every meaningful gain asked something of you first — not because the universe is cruel, but because the asking is what makes the having mean something. You have already paid more tolls than you remember. This one is no different.",
    failText:
      "The gate stays down. Think of the toll that isn't paid in coin, but in the uncomfortable possibility of losing what you put forward.",
    omen: "A genuine, slightly frightening opportunity crossing your path soon is the bridge keeper testing whether you'll pay the toll this time.",
  },
  {
    id: "wealth-8",
    chain: "wealth",
    order: 8,
    title: "The Open Palm",
    mysticalIntro:
      "A closed fist cannot receive anything new — there simply isn't room. The final test before the vault is not about earning at all. Name what must happen first, and the merchant will finally trust you with more.",
    riddle:
      "I must be done with what is already in your hand before anything new can be placed there, and yet most people mistake me for loss. What am I?",
    options: [
      { id: "a", text: "Spending" },
      { id: "b", text: "Releasing" },
      { id: "c", text: "Sharing" },
      { id: "d", text: "Investing" },
    ],
    correctOptionId: "b",
    successText:
      "Correct. The fist unclenches, and for the first time you notice how tired your own hand had become from the holding. An open palm looks more vulnerable than a closed fist, but only an open palm can actually catch what's coming. Let go of what you've outgrown — a habit, a job, a story about scarcity — to make literal room.",
    failText:
      "The fist stays closed. Think of the difficult, often quiet act of unclenching from something you've been gripping out of fear rather than need.",
    omen: "An unplanned, almost impulsive act of giving something away is the open palm announcing itself, just before the new arrives.",
  },
  {
    id: "wealth-9",
    chain: "wealth",
    order: 9,
    title: "The Coin With Two Faces",
    mysticalIntro:
      "You have learned patience, the wind, the slow alchemy of time, the buried chest, the seed in winter, the ledger, the toll, the open palm. One coin remains on the table, and it asks the oldest question of all.",
    riddle:
      "I have two faces, and the wealthy spend their whole lives discovering that only one of them was ever real money. What am I?",
    options: [
      { id: "a", text: "Currency" },
      { id: "b", text: "Value" },
      { id: "c", text: "A Coin" },
      { id: "d", text: "Profit" },
    ],
    correctOptionId: "b",
    successText:
      "Correct. The coin spins once on the table and settles, and for a moment you see both faces at once: the number on the price tag, and the meaning underneath it. True wealth was never only the figure in the ledger — it is the freedom, the time, the peace it was always meant to purchase. Chase the second face, and the first one tends to follow more easily than you'd think. The Path of Wealth is complete.",
    failText:
      "The coin keeps spinning, refusing to land. Think of the word for what a thing is genuinely worth to you, beneath whatever number is stamped on it.",
    omen: "Spending money on something that brings disproportionate, lasting joy rather than fleeting satisfaction is this riddle's answer, lived rather than spoken.",
  },

  // ───────────────────────── WARNING ─────────────────────────

  // ───────────────────────── WARNING ─────────────────────────
  {
    id: "warning-1",
    chain: "warning",
    order: 1,
    title: "The Watching Eye",
    mysticalIntro:
      "Not all fortunes are celebrations — some are lanterns held up to a crossroads. The lantern will not light until you name what tells you it is time to choose.",
    riddle:
      "I have a face, but no eyes. I have hands, but no arms. I never speak, yet I am the first thing you check before any decision. What am I?",
    options: [
      { id: "a", text: "A Compass" },
      { id: "b", text: "A Mirror" },
      { id: "c", text: "A Clock" },
      { id: "d", text: "A Map" },
    ],
    correctOptionId: "c",
    successText:
      "Correct. The lantern flares to life. You stand at a crossroads; if you do not choose, the path will narrow until only one remains. The spirits do not ask you to be fearless. They ask you to be afraid and go anyway — the courage required is not enormous, just enough for the next single step.",
    failText:
      "The lantern stays dark. Think of what hangs on the wall and silently insists you not waste any more of it.",
    omen: "Three consecutive nights of vivid dreams signals this message is urgent. Keep a record of what appears.",
  },
  {
    id: "warning-2",
    chain: "warning",
    order: 2,
    title: "The Gilded Cage",
    mysticalIntro:
      "There is something in your life that looks like a blessing but functions as a limitation. The cage door will not be named for you — you must name it yourself.",
    riddle:
      "From the outside, I look exactly like freedom. From the inside, I am still keeping you in one place. What might I be?",
    options: [
      { id: "a", text: "A Garden" },
      { id: "b", text: "A Comfort Zone" },
      { id: "c", text: "A Palace" },
      { id: "d", text: "A Home" },
    ],
    correctOptionId: "b",
    successText:
      "Correct. The gilding flakes away to reveal the bars beneath. A comfortable situation can quietly become a ceiling — the bars are beautiful and the captive has often forgotten they are a captive. Where have you stopped imagining beyond what already exists?",
    failText:
      "The bars remain hidden. Think of the situation that feels safe enough to stay in, but isn't quite enough to grow in.",
    omen: "A bird straining at a window but not finding its way out mirrors the situation the spirits are pointing to.",
  },
  {
    id: "warning-3",
    chain: "warning",
    order: 3,
    title: "The Second Voice",
    mysticalIntro:
      "You have been listening to the louder voice — the one that speaks in logic and practicality. Name the second voice, and it will finally be heard.",
    riddle:
      "I speak only in silence, and I am loudest exactly when you try hardest not to listen. What am I?",
    options: [
      { id: "a", text: "Doubt" },
      { id: "b", text: "Fear" },
      { id: "c", text: "Intuition" },
      { id: "d", text: "Memory" },
    ],
    correctOptionId: "c",
    successText:
      "Correct. The second voice steadies, no longer a whisper but a clear note. It is not anxiety — it is intelligence. The hesitation before you say yes, the restlessness at three in the morning: give it some of your attention before the louder voice commits you to something it cannot undo.",
    failText:
      "Silence answers, unmoved. Think of the quiet, older knowing that speaks in unease rather than words.",
    omen: "Waking suddenly in the night without cause is the second voice clearing its throat. Lie still and listen.",
  },
  {
    id: "warning-4",
    chain: "warning",
    order: 4,
    title: "The Fraying Rope",
    mysticalIntro:
      "You have been holding too many things for too long, and the rope is beginning to show the strain. Name what stretches, and the rope will be allowed to rest.",
    riddle:
      "The longer I am pulled tight without rest, the closer I come to snapping entirely. What might I represent in you?",
    options: [
      { id: "a", text: "Trust" },
      { id: "b", text: "Patience" },
      { id: "c", text: "Energy" },
      { id: "d", text: "All of these — your capacity" },
    ],
    correctOptionId: "d",
    successText:
      "Correct. The rope slackens, just slightly. This is not a weakness — it is a structural warning that an engineer would take seriously. What was the last thing you did that had no purpose other than restoring you? If you cannot answer, that is the answer. Rest is the most urgent thing on your list.",
    failText:
      "The rope creaks but holds. Think bigger than one thread — what is it, in total, that you have been stretching thin?",
    omen: "Something in your environment breaking unexpectedly is the physical echo of this warning.",
  },
  {
    id: "warning-5",
    chain: "warning",
    order: 5,
    title: "The False Map",
    mysticalIntro:
      "You have been following instructions written for someone else's life. Name what you have mistaken for your own path, and the lantern lights one step further.",
    riddle:
      "I was drawn for a journey that was never yours, and yet you have been using me to find your way for years. What might I be?",
    options: [
      { id: "a", text: "An Old Habit" },
      { id: "b", text: "Borrowed Expectations" },
      { id: "c", text: "Advice" },
      { id: "d", text: "A Family Tradition" },
    ],
    correctOptionId: "b",
    successText:
      "Correct. The false map dissolves into mist. Maps written for one terrain cannot navigate another. The spirits are not saying the instructions were wrong — only that they were wrong for you. Permission granted to draw your own.",
    failText:
      "The map holds its false shape. Think of what was handed to you by another's hopes, not your own.",
    omen: "Getting lost — even briefly, even physically — is the universe making the metaphor literal. Notice where you end up.",
  },
  {
    id: "warning-6",
    chain: "warning",
    order: 6,
    title: "The Borrowed Voice",
    mysticalIntro:
      "Somewhere along the way, you began arguing for things in someone else's words, defending positions you never actually examined yourself. The lantern dims around anything not truly your own. Name what you've been speaking in.",
    riddle:
      "I sound exactly like conviction, but I was never actually yours to begin with — only repeated, until repetition felt like belief. What am I?",
    options: [
      { id: "a", text: "An Opinion" },
      { id: "b", text: "A Borrowed Belief" },
      { id: "c", text: "An Argument" },
      { id: "d", text: "A Habit of Speech" },
    ],
    correctOptionId: "b",
    successText:
      "Correct. The lantern brightens, and your own voice, underneath the borrowed one, sounds rustier but more honest. Some of what you defend so fiercely was never actually examined — only inherited. It is worth, occasionally, taking your own convictions out and checking whether you still agree with them, or whether you were simply quoting someone louder than you.",
    failText:
      "The lantern stays dim. Think of the thing that wears the costume of your own conviction while actually belonging to someone else entirely.",
    omen: "Catching yourself mid-sentence, repeating an opinion you've never actually examined, is the borrowed voice exposing itself. Pause there.",
  },
  {
    id: "warning-7",
    chain: "warning",
    order: 7,
    title: "The Door Held Shut From Inside",
    mysticalIntro:
      "Some doors that seem locked from the outside are, on closer inspection, being held shut from within — by the very person standing behind them. Name what's bracing the door, and it will finally give.",
    riddle:
      "I look exactly like an obstacle blocking your way forward, but the uncomfortable truth is that I am standing on your own side of the door. What might I be?",
    options: [
      { id: "a", text: "Circumstance" },
      { id: "b", text: "Bad Luck" },
      { id: "c", text: "Self-Sabotage" },
      { id: "d", text: "Other People" },
    ],
    correctOptionId: "c",
    successText:
      "Correct. The bracing arm relaxes, and the door swings open more easily than years of pushing from the outside ever managed. This is not an indictment — most people brace doors shut out of old protection, not malice. But the threat you've been guarding against may no longer be standing on the other side. It's safe to let go of the handle now.",
    failText:
      "The door holds firm. Think of the obstacle that, uncomfortably, has your own fingerprints on the inside of the frame.",
    omen: "Noticing yourself talk yourself out of something good, right as it becomes possible, is the brace arm tightening. Name it when it happens.",
  },
  {
    id: "warning-8",
    chain: "warning",
    order: 8,
    title: "The Storm Mistaken for Weather",
    mysticalIntro:
      "Some patterns repeat so often you've started calling them simply how things are, rather than recognising them as a storm that keeps returning to the same field. Name the cycle, and the spirits will finally let you see its shape.",
    riddle:
      "I return again and again in slightly different clothing — a different job, a different person, the same outcome — and I will keep returning until I am finally named for what I am. What am I?",
    options: [
      { id: "a", text: "Bad Luck" },
      { id: "b", text: "A Pattern" },
      { id: "c", text: "Fate" },
      { id: "d", text: "Coincidence" },
    ],
    correctOptionId: "b",
    successText:
      "Correct. The recurring storm, finally named, loses some of its mystery and most of its menace. What felt like an unlucky string of unrelated events was, in fact, one single lesson arriving in several disguises because it hadn't been received the first three times. You don't need to fear the next round — you only need to actually look at what it keeps trying to show you.",
    failText:
      "The storm keeps its disguise. Think of what's underneath several seemingly unrelated repeat experiences that, looked at together, share one obvious shape.",
    omen: "Noticing the same conflict, the same type of disappointment, recurring under a new name is the pattern finally surfacing for examination.",
  },
  {
    id: "warning-9",
    chain: "warning",
    order: 9,
    title: "The Lantern Turned Inward",
    mysticalIntro:
      "You have named the second voice, the gilded cage, the fraying rope, the false map, the borrowed voice, the held door, and the returning storm. One final warning remains, and it has been the quietest of all, because it was never about anything outside you.",
    riddle:
      "I have been the source of every other warning on this path, disguised as circumstance, other people, and bad luck — though I was, the entire time, simply asking to be looked at directly. What am I?",
    options: [
      { id: "a", text: "Your Shadow Self" },
      { id: "b", text: "Your Fear" },
      { id: "c", text: "Your Inner Critic" },
      { id: "d", text: "Yourself" },
    ],
    correctOptionId: "d",
    successText:
      "Correct. The lantern turns, finally, to illuminate the one place it had been carefully avoiding the entire path: you. This is not a condemnation. Every warning on this road was love wearing a stern face, trying to get your attention before a smaller problem became a larger one. You have been listening. That is the whole, quiet point. The Path of Warning is complete.",
    failText:
      "The lantern keeps pointing outward. Think of the one constant present in every single warning this path has shown you, however differently each one was disguised.",
    omen: "A moment of unexpected, unflinching self-honesty — admitting a truth to yourself you've avoided for a while — is this final lantern, lit at last.",
  },

  // ───────────────────────── BLESSING ─────────────────────────

  // ───────────────────────── BLESSING ─────────────────────────
  {
    id: "blessing-1",
    chain: "blessing",
    order: 1,
    title: "Blessing of the Moon",
    mysticalIntro:
      "You have been carrying more than your share, and the spirits see it. Silver light will only fall once you name what never truly disappears, only changes shape.",
    riddle:
      "I wax and I wane, I vanish almost entirely and then return — but I am never truly gone. What am I?",
    options: [
      { id: "a", text: "The Tide" },
      { id: "b", text: "Hope" },
      { id: "c", text: "The Moon" },
      { id: "d", text: "A Memory" },
    ],
    correctOptionId: "c",
    successText:
      "Correct. Moonlight pours down, full and silver. This fortune brings a specific blessing: release. Something you have been holding — guilt, grief, a version of yourself you've outgrown — is ready to be laid down. You are allowed to be different than you were.",
    failText:
      "The sky stays dark. Think of what hangs overhead, sometimes a sliver, sometimes whole, but always somewhere up there.",
    omen: "A full moon appearing larger than usual within the next cycle is the blessing's confirmation.",
  },
  {
    id: "blessing-2",
    chain: "blessing",
    order: 2,
    title: "The Healer's Touch",
    mysticalIntro:
      "There is a gift in your hands that you may not have named. The healer's lantern asks you to name the one resource that multiplies the more it's given away.",
    riddle:
      "I cost nothing to give, yet I am one of the rarest gifts for a person to ever fully receive. What am I?",
    options: [
      { id: "a", text: "Money" },
      { id: "b", text: "Advice" },
      { id: "c", text: "Kindness" },
      { id: "d", text: "Time" },
    ],
    correctOptionId: "c",
    successText:
      "Correct. Warmth spreads from your open palm. The capacity to walk into a difficult room and ease something, to offer a presence genuinely nourishing to those who receive it — this is not a small thing. Use it without apology, without waiting for validation to confirm what your hands have always known.",
    failText:
      "The light dims slightly. Think of the gift that requires no wallet, no calendar — only attention and intent.",
    omen: "Something hurt finding its way to you is the gift declaring itself.",
  },
  {
    id: "blessing-3",
    chain: "blessing",
    order: 3,
    title: "The Ancestor's Hand",
    mysticalIntro:
      "You did not arrive in this life empty. Before the ancestors lend you their strength, they ask you to name what they passed down before you ever drew breath.",
    riddle:
      "I was given to you before you were born, and I will be spoken long after you are gone. What am I?",
    options: [
      { id: "a", text: "A Story" },
      { id: "b", text: "A Tradition" },
      { id: "c", text: "A Memory" },
      { id: "d", text: "A Name" },
    ],
    correctOptionId: "d",
    successText:
      "Correct. A warm hand rests briefly on your shoulder, then is gone. You carry the accumulated resilience of every person who came before you. When you feel depleted, you are permitted to reach backward through time and borrow their strength. It is yours by inheritance.",
    failText:
      "The hand withdraws. Think of the single word others call you, chosen for you before you could choose anything yourself.",
    omen: "An unexpected memory of someone who has passed — vivid, warm, unbidden — is them reaching forward to remind you.",
  },
  {
    id: "blessing-4",
    chain: "blessing",
    order: 4,
    title: "The Song Remembered",
    mysticalIntro:
      "There is a version of you that exists entirely outside productivity and the performance of having your life together. Name what carries you backward in an instant, and it returns to you.",
    riddle:
      "I can transport you decades into the past in three notes or less, without you ever choosing to go there. What am I?",
    options: [
      { id: "a", text: "A Photograph" },
      { id: "b", text: "A Scent" },
      { id: "c", text: "A Song" },
      { id: "d", text: "A Voice" },
    ],
    correctOptionId: "c",
    successText:
      "Correct. A melody drifts in from somewhere unplaceable, and for a moment you are exactly who you were before the serious business of becoming a functional adult. This is the part of you that keeps the whole enterprise worth having. When delight comes, do not dismiss it as trivial.",
    failText:
      "The room stays quiet. Think of what plays on the radio and instantly rewinds your whole life by twenty years.",
    omen: "Hearing a song unexpectedly that takes you back to a happy time is the blessing opening its first door.",
  },
  {
    id: "blessing-5",
    chain: "blessing",
    order: 5,
    title: "Grace in the Ordinary",
    mysticalIntro:
      "Mystics across centuries have described the same experience: the sudden perception of the extraordinary inside the ordinary. Name what is always present, and the open hand opens a little further.",
    riddle:
      "I am everywhere, all the time, yet I am only ever noticed by those who choose, deliberately, to look. What am I?",
    options: [
      { id: "a", text: "Luck" },
      { id: "b", text: "Magic" },
      { id: "c", text: "Light" },
      { id: "d", text: "Grace" },
    ],
    correctOptionId: "d",
    successText:
      "Correct. The veil thins, just for a moment — the light through a window becomes unbearably beautiful, a cup of tea tastes like proof that existence is kind. These are not hallucinations. They are moments when grace makes itself briefly visible.",
    failText:
      "Nothing shifts — yet. Think of the word for the sacred moving, unannounced, through the everyday.",
    omen: "A moment of inexplicable gratitude, for no specific thing, is grace making itself briefly visible.",
  },
  {
    id: "blessing-6",
    chain: "blessing",
    order: 6,
    title: "The Uninvited Guest",
    mysticalIntro:
      "Some blessings arrive disguised as their opposite — a closed door, a cancelled plan, a difficult year — and are only recognised much later, looking backward. Name the disguise, and the gift inside it is finally visible.",
    riddle:
      "I often arrive wearing the costume of disappointment, and only reveal my true face to those who are willing to wait and look again. What am I?",
    options: [
      { id: "a", text: "Bad Luck" },
      { id: "b", text: "A Hidden Blessing" },
      { id: "c", text: "Fate" },
      { id: "d", text: "A Test" },
    ],
    correctOptionId: "b",
    successText:
      "Correct. The costume falls away, and underneath it is something you genuinely needed, arriving in the only shape that could get past your defences. Not every disappointment is secretly a gift — but some of your worst ones already were, and you may only just now be ready to see which.",
    failText:
      "The costume holds. Think of the kind of gift that has to first look like a loss before it can be unwrapped.",
    omen: "Looking back at an old disappointment and feeling, for the first time, something close to gratitude for it is this blessing finally being recognised.",
  },
  {
    id: "blessing-7",
    chain: "blessing",
    order: 7,
    title: "The Cup Already Full",
    mysticalIntro:
      "There is a particular kind of blindness that comes from always reaching for the next thing before noticing the hand already holding something good. Name the practice that cures it, and the cup is seen at last.",
    riddle:
      "I do not add anything new to your life, and yet practising me regularly has been shown, again and again, to make an entire life feel different. What am I?",
    options: [
      { id: "a", text: "Optimism" },
      { id: "b", text: "Gratitude" },
      { id: "c", text: "Mindfulness" },
      { id: "d", text: "Patience" },
    ],
    correctOptionId: "b",
    successText:
      "Correct. The cup, examined closely, turns out to have been full this whole time — you had simply been looking past the rim toward an empty cup that didn't exist yet. This is not a call to stop wanting more. It is an invitation to notice that wanting more and already having enough can comfortably sit in the same cup, at the same time.",
    failText:
      "The cup still looks half-empty. Think of the simple, repeatable practice of naming what's already good, out loud or on paper, before asking for anything else.",
    omen: "Writing or saying three good things from an ordinary day, without prompting, is this blessing taking root.",
  },
  {
    id: "blessing-8",
    chain: "blessing",
    order: 8,
    title: "The Stranger's Kindness",
    mysticalIntro:
      "Some of the most important blessings in a life arrive from people who will never know they mattered — a stranger's small act, held for years without their awareness. Name the quiet chain this creates, and it links to you.",
    riddle:
      "I travel from person to person without ever being asked to, multiplying as I go, and the one who starts me rarely sees how far I eventually reach. What am I?",
    options: [
      { id: "a", text: "A Rumour" },
      { id: "b", text: "Generosity" },
      { id: "c", text: "A Chain of Kindness" },
      { id: "d", text: "Good Fortune" },
    ],
    correctOptionId: "c",
    successText:
      "Correct. Somewhere down the chain, invisible to you, is a link you started without realising it — a moment of unthinking kindness that is still, right now, travelling onward through someone else's day. You are both the inheritor of countless such moments and, increasingly, the one passing them forward. Neither role requires applause to matter.",
    failText:
      "The chain pauses, waiting to be named correctly. Think of the word for an act of goodwill that keeps moving long after the person who started it has forgotten about it.",
    omen: "An unexpected small kindness from a stranger — held door, a returned item, an unprompted compliment — is a link in this chain reaching you.",
  },
  {
    id: "blessing-9",
    chain: "blessing",
    order: 9,
    title: "The Blessing You Already Are",
    mysticalIntro:
      "You have walked the moonlit release, the healer's hands, the ancestor's name, the remembered song, grace in the ordinary, the disguised gift, the full cup, and the stranger's chain of kindness. One blessing remains unnamed, and it has been standing closer than any of the others.",
    riddle:
      "I have been quietly present in every blessing this path has shown you, the one constant beneath grace, kindness, gratitude, and gift — and you have likely never once thought to count yourself among them. What am I?",
    options: [
      { id: "a", text: "Luck" },
      { id: "b", text: "Fate" },
      { id: "c", text: "A Blessing" },
      { id: "d", text: "Light" },
    ],
    correctOptionId: "c",
    successText:
      "Correct. The final answer turns the lantern's light back toward you, and for once you let it land without flinching or deflecting it elsewhere. Every gift this path described — the release, the healing hands, the inherited name, the song, the grace, the disguised kindness, the full cup, the stranger's chain — exists in the world partly because you are also capable of being all of them, to someone else, without even trying very hard. You are not only a person who receives blessings. You are one. This path, and your journey through Prophecy Puzzle's five chains, is now complete.",
    failText:
      "The lantern keeps pointing outward, away from you. Think of the one word this entire path has been circling, that you have been strangely reluctant to apply to yourself.",
    omen: "Someone, unprompted, telling you that you mattered to them is the universe finally agreeing with this riddle's answer, out loud.",
  },
  // Add these to the puzzles array in lib/puzzles.ts

  // ───────────────────────── DESTINY (10–15) ─────────────────────────
  {
    id: "destiny-10",
    chain: "destiny",
    order: 10,
    title: "The Twice-Told Name",
    mysticalIntro:
      "There is a name others call you that has slowly become the shape you pour yourself into. Before the path continues, it asks whether the name still fits.",
    riddle:
      "I am given to you by others, worn so long you forget it was ever put on from the outside. What am I?",
    options: [
      { id: "a", text: "A Reputation" },
      { id: "b", text: "A Role" },
      { id: "c", text: "A Label" },
      { id: "d", text: "An Identity" },
    ],
    correctOptionId: "d",
    successText:
      "Correct. The name softens at its edges, becomes suggestion rather than verdict. An identity is a useful garment, not a sentence. You are permitted to try on a different one, quietly, before anyone notices — and keep it if it fits the person you are actually becoming rather than the one you agreed to be at an earlier, less informed point in your life.",
    failText:
      "The path holds. Think of the complete, assembled picture of who you believe yourself to be — the whole story, not just one chapter of it.",
    omen: "Someone addressing you by an unexpected nickname, one that fits better than your given one, is the path suggesting a refit.",
  },
  {
    id: "destiny-11",
    chain: "destiny",
    order: 11,
    title: "The Unfinished Sentence",
    mysticalIntro:
      "Every life contains at least one sentence begun with great conviction and then quietly abandoned mid-clause. The path will not move until you locate yours.",
    riddle:
      "I am the project set aside, the letter unsent, the conversation paused indefinitely — the thing that still waits for you exactly where you left it. What am I?",
    options: [
      { id: "a", text: "Unfinished Business" },
      { id: "b", text: "A Regret" },
      { id: "c", text: "A Dream Deferred" },
      { id: "d", text: "A Loose End" },
    ],
    correctOptionId: "a",
    successText:
      "Correct. The sentence resumes, ink still wet. Not everything unfinished needs completion — some things were rightly left mid-sentence, because the story moved in a better direction. But some things have been quietly accumulating weight precisely because they haven't been either finished or released. You know which of yours is which.",
    failText:
      "The sentence trails off again. Think of the phrase for what remains when accounts are not yet settled, conversations not yet had, work not yet done.",
    omen: "A letter, message, or call from someone you've been meaning to contact is the unfinished sentence extending itself toward you.",
  },
  {
    id: "destiny-12",
    chain: "destiny",
    order: 12,
    title: "The Compass Without North",
    mysticalIntro:
      "There are seasons when every direction feels equally uncertain, and the compass spins without settling. The path does not ask you to stop the spinning — only to name it honestly.",
    riddle:
      "I am not confusion and I am not failure — I am the necessary state of having outgrown one direction before the next one becomes clear. What am I?",
    options: [
      { id: "a", text: "Being Lost" },
      { id: "b", text: "Transition" },
      { id: "c", text: "Uncertainty" },
      { id: "d", text: "A Crossroads" },
    ],
    correctOptionId: "b",
    successText:
      "Correct. The compass steadies — not to a fixed point, but to a gentle wobble that is, itself, a kind of direction. Transition is not the space between two lives. It is a life in its own right, with its own intelligence and its own necessary lessons. Let it take the time it needs without calling it by the wrong name.",
    failText:
      "The needle keeps spinning. Think of the word for the passage between two chapters — not the end of one or the start of another, but the white space itself.",
    omen: "A journey taken without a clear destination that nevertheless arrives somewhere interesting is the compass finding its own north.",
  },
  {
    id: "destiny-13",
    chain: "destiny",
    order: 13,
    title: "The Returning Pilgrim",
    mysticalIntro:
      "Every seeker eventually returns to where they started — and finds it changed, not because the place moved, but because they did. The pilgrim's road asks what you will finally be able to see that you could not see before you left.",
    riddle:
      "I look identical to where you started, yet when you return to me after a long journey, I am entirely transformed. What am I?",
    options: [
      { id: "a", text: "Home" },
      { id: "b", text: "A Familiar Place" },
      { id: "c", text: "The Beginning" },
      { id: "d", text: "The Past" },
    ],
    correctOptionId: "a",
    successText:
      "Correct. The door opens onto a room you know by heart, and it is different than you remember, though nothing has moved. Home — whatever or wherever yours is — looks the way it does now because you left it, and what you brought back with you has changed the light inside it. Return is not defeat. It is the journey completing its full shape.",
    failText:
      "The door stays closed a little longer. Think of the place that holds your earliest self — unchanged on the outside, different entirely when seen through new eyes.",
    omen: "Returning to a familiar place and feeling it differently — lighter, stranger, more yours — is the pilgrim's homecoming made real.",
  },
  {
    id: "destiny-14",
    chain: "destiny",
    order: 14,
    title: "The Shadow That Precedes You",
    mysticalIntro:
      "Before you enter any room, your reputation walks in ahead of you. But there is something else that also precedes you — something quieter, and truer, and worth cultivating more carefully than the reputation.",
    riddle:
      "I enter the room before you do, though I have no body. I am made entirely of what you have consistently done, not what you have said. What am I?",
    options: [
      { id: "a", text: "Your Reputation" },
      { id: "b", text: "Your Presence" },
      { id: "c", text: "Your Character" },
      { id: "d", text: "Your Energy" },
    ],
    correctOptionId: "c",
    successText:
      "Correct. The room shifts, very slightly, to make room for you — the real you, not the version of you that exists in other people's descriptions. Character is the slow, quiet accumulation of small choices made when no one particularly important was watching. It is the only thing you bring into every room that cannot be borrowed, faked for long, or taken away.",
    failText:
      "The room doesn't yet know you're coming. Think of what is built not by what you say about yourself, but by what you do when it would be easier not to.",
    omen: "Someone describing you to a stranger in terms that surprise you with their accuracy is your character, glimpsed from the outside.",
  },
  {
    id: "destiny-15",
    chain: "destiny",
    order: 15,
    title: "The Star That Already Arrived",
    mysticalIntro:
      "Ancient stargazers built their entire understanding of the sky on light that had already been traveling for centuries before human eyes existed to receive it. The path's final question is about the light already on its way to you.",
    riddle:
      "By the time you see me, I have already been traveling toward you for longer than you know — and nothing can stop me from arriving once I am already in motion. What am I?",
    options: [
      { id: "a", text: "Starlight" },
      { id: "b", text: "Destiny" },
      { id: "c", text: "A Good Omen" },
      { id: "d", text: "The Future" },
    ],
    correctOptionId: "b",
    successText:
      "Correct. The night sky clarifies overhead, and for a moment every star feels like a letter addressed specifically to you. Something that was set in motion long before this moment is still arriving — not because the universe is sentimental, but because the choices and forces already in play are pointing in a particular direction, and that direction is yours. You do not need to chase it. You only need to be present when it lands.",
    failText:
      "The stars keep their distance a little longer. Think of what has been moving toward this moment for longer than any single decision you made — the accumulated pull of everything you already are.",
    omen: "A clear night with unusual visibility — more stars than you expected — is the light from this riddle, arriving right on time.",
  },

  // ───────────────────────── LOVE (10–15) ─────────────────────────
  {
    id: "love-10",
    chain: "love",
    order: 10,
    title: "The Language Without Words",
    mysticalIntro:
      "Long before two people find shared language, they share something older and more accurate. The thread will not carry this lesson until you name the first tongue anyone ever learned.",
    riddle:
      "I was the first language you ever spoke, before you knew any words at all — and in the right company, you still speak me most fluently. What am I?",
    options: [
      { id: "a", text: "Silence" },
      { id: "b", text: "Touch" },
      { id: "c", text: "Laughter" },
      { id: "d", text: "Music" },
    ],
    correctOptionId: "b",
    successText:
      "Correct. A warmth settles over the reading, unhurried. The first question any body asks of another is not what do you think but am I safe with you. A hand on a shoulder, a held door, the deliberate closing of the distance between two chairs — these are sentences. Pay attention to how people speak this language when they don't know you're listening.",
    failText:
      "The reading waits. Think of the most immediate, physical form of connection — the one a newborn understands before sound or sight are even fully online.",
    omen: "An unexpected, comfortable silence with someone is this language being spoken at its most fluent.",
  },
  {
    id: "love-11",
    chain: "love",
    order: 11,
    title: "The Apology That Arrived Too Late",
    mysticalIntro:
      "There is a particular tenderness required for love that has been wounded and is considering whether to try again. The thread asks you to name what must happen before the wound can close.",
    riddle:
      "I am the thing the wound is waiting for before it will agree to become a scar. Without me, it stays open. What am I?",
    options: [
      { id: "a", text: "Time" },
      { id: "b", text: "An Apology" },
      { id: "c", text: "Forgiveness" },
      { id: "d", text: "Understanding" },
    ],
    correctOptionId: "c",
    successText:
      "Correct. The wound breathes out, just slightly. Forgiveness is not the same as an apology received — it can be given long before one arrives, or long after it becomes clear one never will. It is not permission for what happened. It is the decision to stop carrying the wound as the heaviest thing in the room. You are allowed to set it down without needing anything from the person who put it there.",
    failText:
      "The wound stays taut. Think of the act that doesn't require anything from the other person — the one you do entirely for yourself, regardless of whether they deserve it.",
    omen: "Dreaming about someone you haven't forgiven, gently and without anger, is the wound signalling it is ready.",
  },
  {
    id: "love-12",
    chain: "love",
    order: 12,
    title: "The Space Between Two People",
    mysticalIntro:
      "Two people who love each other well have learned to make something in the space between them that belongs to neither one alone. Name what grows there, and the thread brightens.",
    riddle:
      "I live in the space between two people who care for each other — I belong to neither, yet I would not exist without both. What am I?",
    options: [
      { id: "a", text: "A Connection" },
      { id: "b", text: "A Relationship" },
      { id: "c", text: "A Story" },
      { id: "d", text: "Trust" },
    ],
    correctOptionId: "b",
    successText:
      "Correct. The thread between two points glows, the space between them suddenly visible as its own living thing. A relationship is not you plus another person — it is a third entity you are both responsible for tending. The question to ask is not only are they good for me, but are we good at this thing we've made together — and are we both actually tending it.",
    failText:
      "The space between remains unnamed. Think of the word for the ongoing, dynamic thing that lives between two people — not the feeling, but the structure they've built together.",
    omen: "A conversation that feels genuinely mutual — neither person performing, both actually present — is the third entity briefly, visibly alive.",
  },
  {
    id: "love-13",
    chain: "love",
    order: 13,
    title: "The Unasked Question",
    mysticalIntro:
      "There is a question sitting in you, unasked, about someone you care about. You have been saving it for a better moment that has not arrived. The thread will not lengthen until you name what keeps it unspoken.",
    riddle:
      "I keep the most important questions from ever being asked, and I dress myself up as politeness, patience, or the right time, which never seems to come. What am I?",
    options: [
      { id: "a", text: "Fear of the Answer" },
      { id: "b", text: "Politeness" },
      { id: "c", text: "Avoidance" },
      { id: "d", text: "Timing" },
    ],
    correctOptionId: "a",
    successText:
      "Correct. The question surfaces, uncomfortable and overdue. The right time is almost never the reason the important question isn't asked — it is almost always the fear of what the answer might require you to do with it. Ask the question. The answer, whatever it is, will be kinder than the permanent not-knowing.",
    failText:
      "The thread loops around the unasked question without quite touching it. Think of what actually keeps a person from asking something they genuinely need to know — not the excuse, but the thing underneath the excuse.",
    omen: "A dream in which someone answers a question you haven't asked yet is the thread showing you it's safe to speak.",
  },
  {
    id: "love-14",
    chain: "love",
    order: 14,
    title: "The Permission Slip",
    mysticalIntro:
      "There are people waiting for a form of love they have never received from outside themselves, because the only signature that could ever make it valid is their own. Name what they are waiting for, and the thread goes taut with recognition.",
    riddle:
      "I am the thing most people spend a lifetime waiting for someone else to give them, not realising it was always theirs to write for themselves. What am I?",
    options: [
      { id: "a", text: "Validation" },
      { id: "b", text: "Approval" },
      { id: "c", text: "Permission" },
      { id: "d", text: "Acceptance" },
    ],
    correctOptionId: "c",
    successText:
      "Correct. The thread tugs, gently insistent. You have been waiting for someone — a parent, a partner, a version of the culture that never arrives — to tell you that you are allowed to take up space, want what you want, be as much as you are. No one is coming to sign that form. It was always a self-issued document. Consider it signed.",
    failText:
      "The thread waits. Think of the document you've been expecting someone in authority to hand you — the one that says you may now proceed to live your actual life.",
    omen: "Making a decision without asking anyone else's opinion, and feeling unexpectedly settled about it, is the permission slip written in your own hand.",
  },
  {
    id: "love-15",
    chain: "love",
    order: 15,
    title: "The Love That Stays",
    mysticalIntro:
      "You have walked the full length of the Red Thread now — twice. Every knot has been examined, every tangle followed to its source. One final truth waits at the end of the thread, quieter than the rest.",
    riddle:
      "I am not the love that arrives like lightning, but the love that remains like weather — undramatic, consistent, and present whether or not anyone is paying attention to me. What kind of love am I?",
    options: [
      { id: "a", text: "Quiet Love" },
      { id: "b", text: "Unconditional Love" },
      { id: "c", text: "Enduring Love" },
      { id: "d", text: "Patient Love" },
    ],
    correctOptionId: "c",
    successText:
      "Correct. The thread, at last, goes entirely still. Enduring love is not the absence of passion — it is passion that has learned to breathe slowly, that has survived the ordinary and the difficult and still chosen to be here tomorrow. The love most worth having is the one that keeps showing up, unremarkably, on regular Tuesdays. You are either building that or you are being it, and both are the same sacred act.",
    failText:
      "The thread trembles, not quite settled. Think of the love described not by how it arrives, but by how long it stays — the love that is simply, persistently there.",
    omen: "A moment of quiet contentment with someone — not excitement, just ease — is enduring love announcing that it has already arrived.",
  },

  // ───────────────────────── WEALTH (10–15) ─────────────────────────
  {
    id: "wealth-10",
    chain: "wealth",
    order: 10,
    title: "The Invisible Inventory",
    mysticalIntro:
      "Every merchant, before expanding, must first conduct a proper audit. The river of fortune asks what most people forget to count when they tally what they have.",
    riddle:
      "I am the wealth most people own but never think to list on any ledger — uncountable, yet the first thing spent when the external kind runs short. What am I?",
    options: [
      { id: "a", text: "Good Health" },
      { id: "b", text: "Relationships" },
      { id: "c", text: "Inner Resources" },
      { id: "d", text: "Knowledge" },
    ],
    correctOptionId: "c",
    successText:
      "Correct. The ledger opens to a page that has never been filled in, though you have been accumulating entries for years. The resilience, the hard-won perspective, the specific set of difficulties you have already survived and been made less frightened by — these are assets. Take inventory. You are richer than the account balance suggests.",
    failText:
      "The ledger closes, briefly. Think of the reserves that cannot be deposited in any bank, but are immediately available at the exact moment external resources run out.",
    omen: "Discovering you handled something difficult more easily than you expected is the invisible inventory declaring itself.",
  },
  {
    id: "wealth-11",
    chain: "wealth",
    order: 11,
    title: "The Market at Midnight",
    mysticalIntro:
      "The most significant transactions of a life do not happen in daylight, in formal settings, with contracts. The merchant's lamp illuminates the deals made in the dark — name what currency they use.",
    riddle:
      "The most valuable exchanges in life are rarely conducted with money. I am the currency used instead, given and received in ordinary conversation, in small acts, in the quality of attention paid. What am I?",
    options: [
      { id: "a", text: "Favours" },
      { id: "b", text: "Goodwill" },
      { id: "c", text: "Reputation" },
      { id: "d", text: "Energy" },
    ],
    correctOptionId: "b",
    successText:
      "Correct. The lamp brightens, and the midnight market fills with the quiet bustle of invisible exchanges. Goodwill is the accumulated interest of every small consistent act of decency, generosity, and reliability — and it returns, in ways that cannot be planned or predicted, with a compounding rate that no financial instrument can touch. Spend it freely. It is the only currency that multiplies through spending.",
    failText:
      "The market stays quiet. Think of the accumulated warm feeling others have toward someone who has consistently, without fanfare, been decent to them.",
    omen: "An unexpected favour from someone you once helped without thinking about it is goodwill, completing its circuit.",
  },
  {
    id: "wealth-12",
    chain: "wealth",
    order: 12,
    title: "The River and the Dam",
    mysticalIntro:
      "Abundance, like water, must be allowed to move. The merchant knows that a river dammed too tightly eventually finds another course around the obstruction. Name what you have been holding too still.",
    riddle:
      "I am the thing that stops flowing when you grip me tightest, and moves most freely when you release your hands from around it. What am I?",
    options: [
      { id: "a", text: "Money" },
      { id: "b", text: "Opportunity" },
      { id: "c", text: "Abundance" },
      { id: "d", text: "Luck" },
    ],
    correctOptionId: "c",
    successText:
      "Correct. The river finds its width again, unhurried and unstoppable. An abundance mindset is not naïve optimism — it is the pragmatic understanding that scarcity thinking tends to produce scarcity outcomes, while a loosened grip tends to allow movement. What is one thing you have been holding so tightly out of fear that the holding itself is keeping it from growing?",
    failText:
      "The river tightens around a bend. Think of the broader word for all forms of plenty — not just money, but space, time, goodness — the total surplus a life can hold.",
    omen: "Spending on something generous without anxiety immediately afterward is the dam opening, exactly one notch.",
  },
  {
    id: "wealth-13",
    chain: "wealth",
    order: 13,
    title: "The Counterfeiter's Tell",
    mysticalIntro:
      "Not everything that glitters in the market is worth what it appears to cost. The merchant who has survived long enough has learned to tell real value from its convincing double. Name the counterfeiter's mark.",
    riddle:
      "I look exactly like success, and I cost more than success — because acquiring me leaves you with less of what success was actually supposed to buy you. What am I?",
    options: [
      { id: "a", text: "Status" },
      { id: "b", text: "Prestige" },
      { id: "c", text: "Wealth for Its Own Sake" },
      { id: "d", text: "The Appearance of Success" },
    ],
    correctOptionId: "d",
    successText:
      "Correct. The merchant turns the coin over, finds the hollow centre, sets it aside. The appearance of success is the most expensive thing in any market — it costs time, peace, often health, and it purchases nothing except the maintenance of itself. The real question is what you were trying to buy with success in the first place. Start buying that directly instead.",
    failText:
      "The coin keeps its shine. Think of what a person purchases when they spend enormous resources on looking like they have something, rather than actually having it.",
    omen: "Catching yourself dressing a situation up for an audience that doesn't actually matter to you is the counterfeiter, caught mid-transaction.",
  },
  {
    id: "wealth-14",
    chain: "wealth",
    order: 14,
    title: "The Second Harvest",
    mysticalIntro:
      "The farmer who harvests early and replants immediately understands something the impatient market never will. The merchant's river carries a question about the second season.",
    riddle:
      "I am what you do with the first harvest that determines whether there will ever be a second one. What am I?",
    options: [
      { id: "a", text: "Saving" },
      { id: "b", text: "Reinvesting" },
      { id: "c", text: "Sharing" },
      { id: "d", text: "Celebrating" },
    ],
    correctOptionId: "b",
    successText:
      "Correct. Seeds return to the earth, and the field prepares for a new season. The first meaningful income, the first success, the first recognition — whatever form your first harvest took — carries within it the seeds of the second, but only if some of it goes back into the ground. What you have learned, earned, or gained is only finished when it's being used to grow something further.",
    failText:
      "The field waits, unseeded. Think of the specific word for putting gains back into the process that produced them, rather than only into your own pocket.",
    omen: "Using something gained from a first success to fund a second attempt — even a small one — is the farmer's hand, returning seed to soil.",
  },
  {
    id: "wealth-15",
    chain: "wealth",
    order: 15,
    title: "The Merchant's Final Count",
    mysticalIntro:
      "The most experienced merchants, at the end of long careers, all describe arriving at the same surprising conclusion. The river stills for the final question of this path.",
    riddle:
      "At the end of a life, the richest people — by any honest accounting — turn out to have accumulated most of me, not money. What am I?",
    options: [
      { id: "a", text: "Wisdom" },
      { id: "b", text: "Love" },
      { id: "c", text: "Memories" },
      { id: "d", text: "Experiences" },
    ],
    correctOptionId: "d",
    successText:
      "Correct. The ledger closes for the last time, and the final column doesn't contain a figure at all — it contains a list of what happened, where you were, who was there, and how it felt. Money is the means. Experience is the thing the means was always for. You are not behind. You are exactly mid-accumulation. The Path of Wealth is complete.",
    failText:
      "The final column stays empty a little longer. Think of the richest possible account of a human life — one that could not be measured in currency but only in the texture and range of what actually occurred.",
    omen: "A vivid, spontaneous memory of something that happened years ago, arriving warmly rather than mournfully, is the final ledger briefly open for inspection.",
  },

  // ───────────────────────── WARNING (10–15) ─────────────────────────
  {
    id: "warning-10",
    chain: "warning",
    order: 10,
    title: "The Loudest Room",
    mysticalIntro:
      "There are environments that slowly, without announcement, begin shaping the person inside them — not through one dramatic event but through accumulation. Name what you absorb without choosing to, and the lantern sharpens.",
    riddle:
      "I am not chosen deliberately, yet I influence everything — the five people around you, the content you consume, the air you spend most hours breathing. What am I?",
    options: [
      { id: "a", text: "Habits" },
      { id: "b", text: "Your Environment" },
      { id: "c", text: "Your Social Circle" },
      { id: "d", text: "Culture" },
    ],
    correctOptionId: "b",
    successText:
      "Correct. The lantern lights the walls of the room you have been sitting in so long you stopped noticing its colour. Environment is not fate — but it is a persistent, patient sculptor. The rooms you spend time in are shaping you. The question is whether you are choosing the rooms or simply remaining in the ones you drifted into, years ago, when you were a different size.",
    failText:
      "The lantern stays dim. Think of the broadest possible word for the total surrounding conditions of a life — everything that isn't you but is adjacent to you, constantly.",
    omen: "Noticing how differently you feel in two different places — same day, same mood, different room — is the environment's quiet influence, briefly visible.",
  },
  {
    id: "warning-11",
    chain: "warning",
    order: 11,
    title: "The Debt Not Tallied",
    mysticalIntro:
      "There is a form of debt that does not appear on any statement, accumulates without interest notices, and becomes due without warning. Name it, and the lantern continues forward.",
    riddle:
      "I accumulate every time you give more than you receive without acknowledging it — until one day I present myself as an outburst, a collapse, or a silent withdrawal that surprises everyone, including you. What am I?",
    options: [
      { id: "a", text: "Burnout" },
      { id: "b", text: "Resentment" },
      { id: "c", text: "Emotional Debt" },
      { id: "d", text: "Exhaustion" },
    ],
    correctOptionId: "c",
    successText:
      "Correct. The unseen ledger surfaces, and the number on it is larger than you expected. Emotional debt is real debt — the interest charges are paid in resentment, detachment, and the slow erosion of the self that was generous enough to give too much in the first place. Start a repayment plan with yourself. Small deposits of rest, refusal, and honest accounting, made regularly.",
    failText:
      "The ledger stays closed. Think of the compound term for the specific, accumulated cost of over-giving — the total balance of unacknowledged expenditure from your own reserves.",
    omen: "Feeling inexplicably resentful toward someone you love, without a clear recent cause, is the emotional debt presenting its first overdue notice.",
  },
  {
    id: "warning-12",
    chain: "warning",
    order: 12,
    title: "The Slow Leak",
    mysticalIntro:
      "Not all damage is done in catastrophic moments. The lantern watches for the small, consistent drains — the ones that register as nothing each time, and everything in total.",
    riddle:
      "I am not the wound that announces itself, but the drain so slow and steady you only notice me when you are already running dry. What am I?",
    options: [
      { id: "a", text: "A Toxic Relationship" },
      { id: "b", text: "A Bad Habit" },
      { id: "c", text: "A Chronic Drain" },
      { id: "d", text: "Low-Grade Stress" },
    ],
    correctOptionId: "d",
    successText:
      "Correct. The lantern finds the small gap in the wall where the heat has been escaping for years. Low-grade, chronic stress is the most underestimated threat in a modern life — it is too familiar to register as emergency, too constant to be noticed clearly, and its cost is paid not in one catastrophic bill but in the texture of every day. Name your leak, and you have already begun sealing it.",
    failText:
      "The drain continues, unnamed. Think of the kind of stress that doesn't make the news of your own life — the background hum of it, below the threshold of crisis but above the threshold of rest.",
    omen: "Noticing that you cannot remember the last day you felt fully at ease is the slow leak identifying its location.",
  },
  {
    id: "warning-13",
    chain: "warning",
    order: 13,
    title: "The Story You're Still In",
    mysticalIntro:
      "Every person is both the protagonist of their story and, occasionally, an unreliable narrator of it. The lantern asks you to consider whether your current version of events is the only accurate account available.",
    riddle:
      "I am the account of your own life that casts you in the most comfortable role — sometimes hero, sometimes victim — regardless of whether the full picture would support that casting. What am I?",
    options: [
      { id: "a", text: "Self-Perception" },
      { id: "b", text: "Your Personal Narrative" },
      { id: "c", text: "Memory" },
      { id: "d", text: "A Bias" },
    ],
    correctOptionId: "b",
    successText:
      "Correct. The narrative opens slightly, making room for a footnote or two that were previously edited out. A personal narrative is not a lie — it is simply a limited vantage point being treated as a complete picture. The most interesting and most useful thing you can do with your own story is occasionally consider how it would read from another chair, with sympathy for everyone seated in it.",
    failText:
      "The account holds its shape. Think of the overarching story you tell yourself about your life — the through-line, the interpretation, the version of events you return to when asked who you are.",
    omen: "Hearing someone describe a shared experience and genuinely not recognising the event as the same one is the narrative loosening its certainty, slightly.",
  },
  {
    id: "warning-14",
    chain: "warning",
    order: 14,
    title: "The Comfortable Lie",
    mysticalIntro:
      "There is a statement you have been repeating so long and so fluently that you may have forgotten it is not actually true. The lantern does not name it for you. But you already know which one it is.",
    riddle:
      "I am the false thing you say to yourself most confidently, the claim that protects you from a more frightening truth you are not yet ready to examine. What am I?",
    options: [
      { id: "a", text: "Denial" },
      { id: "b", text: "A Comfortable Lie" },
      { id: "c", text: "A Protective Story" },
      { id: "d", text: "An Excuse" },
    ],
    correctOptionId: "b",
    successText:
      "Correct. The lantern doesn't flinch, and for a moment, neither do you. Every comfortable lie was originally a kindness the mind extended to itself, a temporary buffer installed during a time when the truth would have been too much to carry. Check whether the installation is still necessary. You are probably sturdier now than when you first put it in.",
    failText:
      "The lantern waits, without judgment. Think of the specifically comfortable kind of untruth — not a malicious deception, but the kind the mind tells itself to avoid something it isn't quite ready for.",
    omen: "A moment of private, voluntary honesty — admitting something to yourself you've been diplomatically phrasing differently — is the comfortable lie, peacefully retiring.",
  },
  {
    id: "warning-15",
    chain: "warning",
    order: 15,
    title: "The Grace of the Warning",
    mysticalIntro:
      "You have followed the lantern through fifteen warnings now, and none of them arrived out of cruelty. The final light asks you to name what all of the warnings were, at their root — the thing they were actually made of, underneath the stern face they wore.",
    riddle:
      "Every warning I have carried on this path was wearing a stern face, but beneath every stern face was the same thing, asking for your attention before it became too late to give it. What was underneath?",
    options: [
      { id: "a", text: "Wisdom" },
      { id: "b", text: "Care" },
      { id: "c", text: "Fear" },
      { id: "d", text: "Truth" },
    ],
    correctOptionId: "b",
    successText:
      "Correct. The lantern goes soft, the stern face finally relaxed. Every warning on this path — the clock, the cage, the second voice, the fraying rope, the false map, the borrowed voice, the held door, the returning storm, the watching eye, the room, the debt, the leak, the narrative, the comfortable lie — was built from the same material. Not judgment. Care. The kind that doesn't flatter, but also doesn't leave. The Path of Warning is complete.",
    failText:
      "The lantern holds its final question a little longer. Think of what a warning actually is, stripped of its urgency — what is a person doing when they warn someone they love about something dangerous ahead?",
    omen: "Receiving a warning from someone and recognising, even through the sting of it, that it was delivered with love rather than cruelty is this final lantern, understood.",
  },

  // ───────────────────────── BLESSING (10–15) ─────────────────────────
  {
    id: "blessing-10",
    chain: "blessing",
    order: 10,
    title: "The Slow Miracle",
    mysticalIntro:
      "Most miracles do not announce themselves. They arrive incrementally, over years, and are only visible in retrospect, when you look back at where you were standing before. Name the slow kind, and the open hand opens further.",
    riddle:
      "I am the miracle that takes so long to arrive you have almost stopped believing in me by the time I do — and when I finally come, I am so gradual you nearly miss me. What am I?",
    options: [
      { id: "a", text: "Healing" },
      { id: "b", text: "Growth" },
      { id: "c", text: "Change" },
      { id: "d", text: "Recovery" },
    ],
    correctOptionId: "a",
    successText:
      "Correct. Silver warmth floods the reading. Healing is the slowest miracle because it does not announce itself at the moment it is working — only afterward, when you realise you have not thought about the old wound in several days. It has already been happening. It may already be further along than you realise. Look back, briefly, at how far the distance is between who you were at the worst of it and who you are answering riddles right now.",
    failText:
      "The miracle takes a little longer to surface. Think of the word for what happens to a wound over time — not dramatic, not one moment, but the slow, cellular process of becoming whole.",
    omen: "A day when you realise you have not thought about something that used to consume you is the slow miracle, briefly measurable.",
  },
  {
    id: "blessing-11",
    chain: "blessing",
    order: 11,
    title: "The Unexpected Teacher",
    mysticalIntro:
      "The greatest teachers rarely arrive in classrooms. Sometimes they arrive as difficulties, sometimes as strangers, sometimes as the one relationship you almost didn't pursue. Name what they all had in common, and the blessing continues.",
    riddle:
      "I am the thing every great teacher in your life gave you — not the information, not the skill, but the invisible gift underneath the lesson, the thing you are still living off long after you've forgotten the class. What am I?",
    options: [
      { id: "a", text: "Knowledge" },
      { id: "b", text: "Confidence" },
      { id: "c", text: "A Framework" },
      { id: "d", text: "Belief in You" },
    ],
    correctOptionId: "d",
    successText:
      "Correct. A warmth arrives in the reading, shaped like a specific face — the person who believed you were capable before you did. Belief, extended from one person to another, is one of the most powerful forces in any life. It does not cost the believer much. It costs the recipient nothing to receive. And it compounds, quietly, for decades. You have been carrying someone's belief in you for longer than you know. And you are also capable of being that for someone else.",
    failText:
      "The lesson waits to be named. Think of the invisible thing a truly good teacher transmits — not the content of what they taught, but what they communicated about you, specifically, that changed what you believed was possible for yourself.",
    omen: "Thinking of a specific person who believed in you during a period when you didn't particularly believe in yourself is this blessing arriving in memory's form.",
  },
  {
    id: "blessing-12",
    chain: "blessing",
    order: 12,
    title: "The Body's Wisdom",
    mysticalIntro:
      "There is an intelligence that predates language, logic, and the carefully constructed opinions of the mind. The open hand asks you to name the first and oldest oracle you were ever given.",
    riddle:
      "I was your first home, your first language, and your first oracle — and you have likely spent a great deal of energy learning to override rather than consult me. What am I?",
    options: [
      { id: "a", text: "Instinct" },
      { id: "b", text: "Your Body" },
      { id: "c", text: "Your Gut" },
      { id: "d", text: "Your Senses" },
    ],
    correctOptionId: "b",
    successText:
      "Correct. Something eases in the reading, unhurried and physical. The body keeps its own account — of what it loves, of what depletes it, of what it has endured, of what it quietly celebrates. This is not mysticism; it is the oldest available data. The tightness in the chest, the lifting in the presence of certain people, the heaviness that arrives in certain rooms — these are information. Begin treating them as such.",
    failText:
      "The oracle stays quiet a moment longer. Think of the physical form you have been walking around in — the entire living system, not just the part that thinks and argues and makes plans.",
    omen: "A physical sensation of ease, lightness, or expansion — in a place, a conversation, a decision — is the body casting its honest vote. Notice it.",
  },
  {
    id: "blessing-13",
    chain: "blessing",
    order: 13,
    title: "The Gift of Starting Over",
    mysticalIntro:
      "Certain cultures have understood for centuries what others resist: the blank page is not an emptiness but a fullness of possibility. Name the gift hidden inside every ending, and the open hand holds something new.",
    riddle:
      "I am mistaken for loss, but I am the only condition under which entirely new things are possible. Without me, nothing that exists now could have begun. What am I?",
    options: [
      { id: "a", text: "An Ending" },
      { id: "b", text: "A Beginning" },
      { id: "c", text: "A Blank Slate" },
      { id: "d", text: "Freedom" },
    ],
    correctOptionId: "a",
    successText:
      "Correct. The page turns, and for a moment both sides are visible at once — what was written on the last one, and the clean possibility of the next. Something in your life that has recently ended, or is in the process of ending, is also in the process of making room. Not as compensation — simply as physics. One thing cannot fill the space already occupied by another. The room is being made. What would you like to put in it?",
    failText:
      "The page waits, not yet turned. Think of the specific condition that must come before every new beginning — not the beginning itself, but what immediately precedes and creates the possibility of it.",
    omen: "Completing something — a project, a relationship chapter, a habit — and feeling, underneath the grief of it, a small, quiet relief is the ending, blessing you on its way out.",
  },
  {
    id: "blessing-14",
    chain: "blessing",
    order: 14,
    title: "The Witness",
    mysticalIntro:
      "Most of what you have survived, endured, and quietly achieved has happened without an audience. The blessing asks you to acknowledge the one witness who was present for all of it, who saw every version of you the world never saw.",
    riddle:
      "I have been present for every private moment of your life — every failure, every small courage, every moment of grace when no one was watching — and I have never once looked away. Who am I?",
    options: [
      { id: "a", text: "Your Memory" },
      { id: "b", text: "Your Higher Self" },
      { id: "c", text: "Yourself" },
      { id: "d", text: "The Universe" },
    ],
    correctOptionId: "c",
    successText:
      "Correct. The reading grows still and warm. You have been the sole witness to a great deal of quiet courage — choices made without applause, difficulty endured without acknowledgment, kindnesses offered without witnesses. None of it went unrecorded. You were there. You saw all of it. You are permitted to count it, privately, as the evidence it actually is.",
    failText:
      "The witness waits to be named. Think of the one who has been present at every single moment of your life without exception — not an external observer, but the only consciousness that has seen every frame.",
    omen: "A moment of unexpected self-compassion — treating yourself with the same generosity you'd extend to someone you love — is the witness finally being believed.",
  },
  {
    id: "blessing-15",
    chain: "blessing",
    order: 15,
    title: "The Open Hand's Last Gift",
    mysticalIntro:
      "You have walked the full length of the Open Hand — twice. The moonlit release, the healer's hands, the ancestor's name, the song, the grace, the uninvited guest, the full cup, the stranger's chain, the slow miracle, the unexpected teacher, the body's wisdom, the gift of endings, the witness within. One final blessing remains, and it is the most ordinary and most radical of all.",
    riddle:
      "I require no special conditions, no external validation, and no particular moment — I can be chosen in any second of any day, regardless of what that day looks like. And I am the most reliably transformative thing a person can do. What am I?",
    options: [
      { id: "a", text: "Gratitude" },
      { id: "b", text: "Acceptance" },
      { id: "c", text: "Beginning Again" },
      { id: "d", text: "Choosing to Be Present" },
    ],
    correctOptionId: "d",
    successText:
      "Correct. The open hand closes, gently, around nothing — and in the nothing is everything currently available. Presence is not a spiritual achievement. It is a decision, made imperfectly and remade continuously, to be in this moment rather than an imagined better one. The blessings described across this entire path — the ancestors, the song, the grace, the stranger's kindness, the body's wisdom, the witness within — all of them are only ever available in this one, specific, unrepeatable second. You are in it. That is the whole blessing. The Path of Blessing is complete.",
    failText:
      "The hand waits, open, for the last gift to be named. Think of the single most available choice — the one requiring no money, no preparation, no special circumstance — that makes every other blessing on this path actually accessible.",
    omen: "A single moment of genuine, undistracted presence — where you are simply here, without wishing you were elsewhere — is this final blessing, lived rather than read.",
  },
];

export function getChainPuzzles(chain: ChainCategory): Puzzle[] {
  return puzzles
    .filter((p) => p.chain === chain)
    .sort((a, b) => a.order - b.order);
}

export function getPuzzleById(id: string): Puzzle | undefined {
  return puzzles.find((p) => p.id === id);
}

export function getPuzzleByChainAndOrder(
  chain: ChainCategory,
  order: number,
): Puzzle | undefined {
  return puzzles.find((p) => p.chain === chain && p.order === order);
}

export const chainOrder: ChainCategory[] = [
  "destiny",
  "love",
  "wealth",
  "warning",
  "blessing",
];
