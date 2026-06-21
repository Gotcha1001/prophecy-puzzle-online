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
      "Every mythology carries the same story: a hero who must leave the familiar world to find what they truly are. The threshold itself asks the final question of this path.",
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
      "Correct. The threshold opens without a sound. You have crossed it before you noticed — most real thresholds don't feel dramatic. The life waiting on the other side has been patient. It simply knew you were coming. This path is complete.",
    failText:
      "Silence answers instead. Listen for what calls back to you from a canyon, exactly as you sent it.",
    omen: "The first sunrise you witness after this crossing carries a particular colour. Remember it — it is yours.",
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
      "There are people we meet and feel an impossible familiarity with, as if the introduction were a formality both souls had forgotten was necessary. Name what connects two such flames, and the chain completes.",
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
      "Correct. The two flames bend toward each other across the dark. The soul has a longer memory than the mind. What feels like acceleration is simply a relationship that has been preparing itself for this lifetime. Breathe into it, not away from it. This path is complete.",
    failText:
      "The flames flicker apart. Think of the word for instantly knowing something — or someone — you have never technically met.",
    omen: "Two flames from separate sources burning toward each other is the ancient sign of twin recognition.",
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
      "There are seasons of dormancy that look, from the outside, indistinguishable from failure. Name what is growing in the cold and dark, and this chain completes.",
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
      "Correct. The frost cracks, and the first green shoot breaks through. The absence of visible results does not mean the absence of progress. What you are building in the unseen is preparing something that will break the surface when the season turns. It always turns. This path is complete.",
    failText:
      "Nothing stirs beneath the ground yet. Think of the smallest thing a gardener plants, trusting what they cannot yet see.",
    omen: "A plant nearby putting out an unexpected new shoot is a sign of your hidden growth surfacing.",
  },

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
      "You have been following instructions written for someone else's life. Name what you have mistaken for your own path, and this chain completes.",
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
      "Correct. The false map dissolves into mist. Maps written for one terrain cannot navigate another. The spirits are not saying the instructions were wrong — only that they were wrong for you. Permission granted to draw your own. This path is complete.",
    failText:
      "The map holds its false shape. Think of what was handed to you by another's hopes, not your own.",
    omen: "Getting lost — even briefly, even physically — is the universe making the metaphor literal. Notice where you end up.",
  },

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
      "Mystics across centuries have described the same experience: the sudden perception of the extraordinary inside the ordinary. Name what is always present, and this final chain completes.",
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
      "Correct. The veil thins, just for a moment — the light through a window becomes unbearably beautiful, a cup of tea tastes like proof that existence is kind. These are not hallucinations. They are moments when grace makes itself briefly visible. This path, and your journey through Prophecy Puzzle's five chains, is now complete.",
    failText:
      "Nothing shifts — yet. Think of the word for the sacred moving, unannounced, through the everyday.",
    omen: "A moment of inexplicable gratitude, for no specific thing, is grace making itself briefly visible.",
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
