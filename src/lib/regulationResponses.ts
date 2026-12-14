export type RegulationPractice = { title: string; kind: "audio" | "vimeo"; bucket?: string; path?: string; vimeoId?: string };
export type RegulationResponse = {
  key: string; option: string; name: string; body: string; need: string;
  short: RegulationPractice; long: RegulationPractice; others: string[];
};

const H = "healing-resource-images";
const C = "content-main-media";
const quiver: RegulationPractice = { title: "Quiver Reset", kind: "vimeo", vimeoId: "1157464289" };
const regeneration: RegulationPractice = { title: "Regeneration Meditation", kind: "audio", bucket: H, path: "audio/1784797550559-s9fmbj.mp3" };

export const SETTLING_QUESTIONS = [
  "Where do you feel that in your body right now?",
  "What would it mean to just sit with this for a moment, without needing to fix it?",
  "What does your body need right now, not your mind, your body?",
  "Can you notice one thing in this moment that feels okay?",
  "What does settled feel like for you, even a little?",
];

export const REGULATION_RESPONSES: RegulationResponse[] = [
  { key: "fight", option: "I want to hit something, or yell at someone, or scream and cry", name: "FIGHT",
    body: "Energy moves outward and upward. Heart rate climbs, muscles tense, breathing quickens. You might feel irritable, reactive, hot, like you need to DO something with the charge. You might push back, argue, take control.",
    need: "You need to discharge the energy safely before you can settle. Calm, slow practices will feel suffocating right now. You need to move it OUT first, then down.",
    short: quiver, long: { title: "Beat of Earth Meditation", kind: "audio", bucket: C, path: "1793221693099-Beat-of-Earth.mp3" },
    others: ["Physical discharge, something that uses the mobilised energy (shaking, walking fast, pressing palms hard into a wall)", "Squeezing a pillow or stress ball, or a quick burst of movement, then voicing what she's feeling out loud", "Extended exhale breathwork AFTER the discharge, not before", "Journalling with force, not gentleness"] },
  { key: "flight", option: "I just want to crawl under a blanket and hide away from the world", name: "FLIGHT",
    body: "Energy goes into escape, you leave, keep busy, overwork or distract yourself. You feel restless, scattered, unable to sit still. You might start cleaning, scrolling, reorganising, anything to avoid being with what just landed.",
    need: "You need an anchor, something that makes staying feel possible. The body wants to run, so the practice has to give it somewhere to BE instead.",
    short: { title: "Flower Balance", kind: "audio", bucket: H, path: "audio/1770617468294-6zigc9.mp3" }, long: { title: "Calm Peace Trust Meditation", kind: "audio", bucket: C, path: "1784872183481-Calm-Peace-Trust-meditation-music.mp3" },
    others: ["Feet flat on the floor, naming five things you can see, four you can touch, three you can hear, two you can smell, one you can taste", "Slowly turning her head and letting your eyes land on things around you, telling your nervous system you aren’t in danger", "Box breathing to slow the pace 4 inhale, 4 hold, 4 exhale, repeat", "A single physical anchor, hands on heart, something weighted on the lap"] },
  { key: "freeze", option: "I can't move, I am frozen and I don't know what to do next", name: "FREEZE",
    body: "The nervous system opts for shutdown, numbness, dissociation, going blank mid-conversation. Mind goes empty. You can't think, can't speak, can't access words. You’re present but not reachable.",
    need: "The opposite of what most people offer. You don't want gentle calming practices initially, you need to gently activate your nervous system to come out of collapse, perhaps through gentle movement, a warm bath, or humming softly. Full relaxation can deepen shutdown.",
    short: quiver, long: { title: "Beach Portal Meditation", kind: "audio", bucket: C, path: "1793228847591-Beach-Portal-meditation.mp3" },
    others: ["Very gentle movement, slow stretching, rocking", "Humming or gentle sound (activates the vagus nerve without overwhelm)", "Shaking, listening to invigorating music, walking, or going outside", "Warmth, a warm drink held in both hands, something temperature-based to bring you back into your body", "Light orienting, just noticing what's around you without analysis"] },
  { key: "flop", option: "I just need to lie down, I am suddenly exhausted and feel a bit faint", name: "FLOP",
    body: "The dorsal vagal nervous system causes the body to go completely limp. This is the deepest shutdown state. The system is saying \"I can't keep going, I need to shut down.\" This is not failure, it's the nervous system protecting itself when activation has exceeded what feels manageable. Blood pressure drops. You need to lie down. Exhaustion arrives suddenly and completely.",
    need: "You cannot be pushed. You cannot be activated too fast. You need something gentler than freeze. The goal is the tiniest, safest signal of life and safety, not regulation, just the beginning of contact.",
    short: { title: "Chakra Balance", kind: "audio", bucket: H, path: "audio/1770630567928-h23hls.mp3" }, long: regeneration,
    others: ["Permission to lie down first, without guilt, without rushing", "Very slow, barely-there breath awareness, not deep breathing, just noticing breath is there", "Gentle body-based approaches like moving meditation, meditative grounding, or yoga nidra (lying-down yoga) help reconnect body and mind without overwhelming the system", "Warmth and weight, a blanket, something solid to press into", "Sound rather than movement, something soft playing in the background, her own voice humming at the lowest possible volume - Brown Noise", "Once you start to come back slightly, then very gentle movement"] },
  { key: "fawn", option: "I need to figure out what I did wrong and make it better for that person", name: "FAWN",
    body: "Energy goes entirely to the other person, you please, appease, puts their needs first. Fawning pulls attention outward, with constant monitoring of others' reactions. You lose yourself, your own body signals disappear under the noise of managing everyone else. You might feel hypervigilant, scanning, over-explaining, over-giving.",
    need: "You need to come back inside yourself. Slowing down to notice your own body signals, “what do I actually want right now”, is itself a powerful intervention.",
    short: { title: "Butterfly Catcher", kind: "audio", bucket: H, path: "audio/1774962913373-mvgqw3.mp3" }, long: regeneration,
    others: ["Grounding practices that redirect awareness back into your body, away from external monitoring", "Body scan starting from the feet, what can YOU feel, not what do you sense from others", "Letting your eyes land on three things with neutral or pleasant qualities, feeling your sit bones or feet making contact with something solid, exhale longer than inhale", "The question: what does MY body need right now? Repeated slowly"] },
  { key: "friend", option: "I want to call up my best friend and tell them everything that happened", name: "FRIEND",
    body: "You reach for connection and co-regulation instinctively. You need someone else present to feel safe. This isn't avoidance, it's your nervous system knowing that another regulated body is what settles you. Co-regulation happens in connection, even a few seconds of tuning in closely to someone safe can be grounding.",
    need: "When another person is available, that IS the regulation. When you’re alone, the practice is to create the felt sense of safe connection without the person being physically present.",
    short: { title: "The Tuning Fork", kind: "audio", bucket: H, path: "audio/1793231646703-43b9b5.mp3" }, long: { title: "The Meeting Room", kind: "audio", bucket: H, path: "audio/1793230029588-5jr0zi.mp3" },
    others: ["Visualisation of a safe, calm person or place", "Self-holding, hand on heart, arms crossed over chest", "Butterfly hug, arms crossed over chest, hands on upper arms or shoulders, bilateral stimulation that mimics co-regulation", "Voice notes to herself, hearing her own voice as a safe presence", "A voice you trust, guiding her back"] },
];
