import type { Game } from "./types";
import { additionalGames } from "./more-games";

const reviewedAt = "2026-07-13";
const common = { editorialStatus: "published" as const, reviewedAt, quality: 5 };

const baseGames: Game[] = [
  {
    ...common, id: "g1", slug: "mirror-moves", title: "Mirror Moves",
    summary: "Partners copy each other’s slow, silly movements like a living mirror.",
    minPlayers: 2, maxPlayers: 10, minAge: 4, maxAge: null, mixedAgeSuitability: "high",
    durationMinutes: { min: 5, max: 15 }, settings: ["indoor", "outdoor"], categories: ["active", "teamwork"],
    playStyle: "cooperative", activityLevel: "medium", noiseLevel: "quiet", messLevel: "none", spaceRequired: "small", preparationMinutes: 0,
    equipment: [], equipmentLevel: "none", accessibilityTags: ["seated", "low-mobility", "low-noise", "visual-simple"],
    setup: ["Pair up. If there is an odd number, make one group of three.", "Choose who will lead first."],
    instructions: ["Face your partner with enough room to move safely.", "The leader makes slow movements while the mirror copies them.", "After one minute, switch leaders.", "Try a final round where no one is the leader."],
    rules: ["Move slowly enough for your partner to follow.", "Keep hands and feet in your own space.", "There are no mistakes—keep going together."],
    ending: "Finish after everyone has led once, or when your chosen time is up.",
    safetyNotes: ["Clear nearby furniture and use seated movements if balance is a concern."],
    variations: [{ title: "Younger players", description: "Use simple animal movements." }, { title: "Challenge", description: "Mirror facial expressions without laughing." }],
    searchKeywords: ["copy", "movement", "no supplies"]
  },
  {
    ...common, id: "g2", slug: "story-chain", title: "Story Chain",
    summary: "Build one surprising family story, one sentence at a time.",
    minPlayers: 2, maxPlayers: null, minAge: 5, maxAge: null, mixedAgeSuitability: "high",
    durationMinutes: { min: 10, max: 25 }, settings: ["indoor", "outdoor"], categories: ["quiet", "creative"],
    playStyle: "cooperative", activityLevel: "low", noiseLevel: "quiet", messLevel: "none", spaceRequired: "small", preparationMinutes: 0,
    equipment: [], equipmentLevel: "none", accessibilityTags: ["seated", "low-mobility", "low-noise", "visual-simple"],
    setup: ["Sit where everyone can hear.", "Choose a playful opening such as ‘One morning, our sofa began to fly…’"],
    instructions: ["The first player says the opening sentence.", "Going around the group, each person adds one sentence.", "Keep building on what came before.", "On the final round, help the story reach an ending."],
    rules: ["Add rather than erase another player’s idea.", "Keep each turn to one or two sentences.", "Anyone may ask for a prompt or pass once."],
    ending: "The group finishes the story together after two or more rounds.",
    safetyNotes: ["Keep story themes comfortable for everyone playing."],
    variations: [{ title: "Drawing version", description: "Draw one part of the story after each turn." }, { title: "Memory challenge", description: "Retell the whole story at the end." }],
    searchKeywords: ["imagination", "bedtime", "talking"]
  },
  {
    ...common, id: "g3", slug: "color-hunt", title: "Color Hunt",
    summary: "Race the clock to spot safe objects in every color of the rainbow.",
    minPlayers: 2, maxPlayers: 12, minAge: 3, maxAge: 10, mixedAgeSuitability: "high",
    durationMinutes: { min: 5, max: 15 }, settings: ["indoor", "outdoor"], categories: ["active", "educational"],
    playStyle: "cooperative", activityLevel: "medium", noiseLevel: "moderate", messLevel: "none", spaceRequired: "medium", preparationMinutes: 0,
    equipment: [], equipmentLevel: "none", accessibilityTags: ["low-mobility", "visual-simple"],
    setup: ["Name the play boundary.", "Choose whether players point to objects or bring safe objects back."],
    instructions: ["Call out a color.", "Players find an object of that color before the count reaches ten.", "Celebrate every different answer.", "Continue until you have found six or more colors."],
    rules: ["Do not climb, open cabinets, or touch breakable objects.", "Walking feet indoors.", "An object can count for more than one shade."],
    ending: "Win together by finding the chosen number of colors.",
    safetyNotes: ["Adults should set clear boundaries and identify off-limits objects first."],
    variations: [{ title: "Seated play", description: "Spot and point to colors from one location." }, { title: "Older players", description: "Search for textures or patterns too." }],
    searchKeywords: ["colors", "toddler", "scavenger hunt"]
  },
  {
    ...common, id: "g4", slug: "sock-toss", title: "Sock Toss Targets",
    summary: "Toss rolled-up socks toward homemade targets and invent scoring challenges.",
    minPlayers: 2, maxPlayers: 8, minAge: 4, maxAge: null, mixedAgeSuitability: "high",
    durationMinutes: { min: 10, max: 25 }, settings: ["indoor"], categories: ["active", "party"],
    playStyle: "either", activityLevel: "medium", noiseLevel: "moderate", messLevel: "none", spaceRequired: "medium", preparationMinutes: 3,
    equipment: ["3–6 pairs of rolled socks", "Bowls, baskets, or paper targets"], equipmentLevel: "household", accessibilityTags: ["seated", "low-mobility"],
    setup: ["Place targets away from windows and breakables.", "Mark an easy and a challenging throw line."],
    instructions: ["Each player takes three tosses.", "Count how many land in or touch a target.", "Move the line or target after each round.", "Try a cooperative round to reach a shared score."],
    rules: ["Throw only rolled socks.", "Wait behind the line until all tossing is finished.", "Younger players may stand closer."],
    ending: "Stop after five rounds or when the group reaches its shared target.",
    safetyNotes: ["Move fragile items and keep everyone out of the throwing lane."],
    variations: [{ title: "Math round", description: "Give targets different point values." }, { title: "Quiet round", description: "Try to land socks without moving the target." }],
    searchKeywords: ["throwing", "rainy day", "household"]
  },
  {
    ...common, id: "g5", slug: "backyard-obstacle-path", title: "Backyard Obstacle Path",
    summary: "Design a safe course for stepping, weaving, balancing, and cheering.",
    minPlayers: 2, maxPlayers: 12, minAge: 5, maxAge: null, mixedAgeSuitability: "high",
    durationMinutes: { min: 20, max: 45 }, settings: ["outdoor"], categories: ["active", "teamwork", "party"],
    playStyle: "either", activityLevel: "high", noiseLevel: "loud", messLevel: "low", spaceRequired: "large", preparationMinutes: 10,
    equipment: ["Chalk or rope", "Cones or safe household markers"], equipmentLevel: "household", accessibilityTags: [],
    setup: ["Inspect a flat play area.", "Lay out four to six simple stations with clear paths between them."],
    instructions: ["Walk everyone through the course.", "Players take turns completing each station.", "After one round, invite players to suggest a safe change.", "Finish with a team relay or personal-best round."],
    rules: ["One player enters each station at a time.", "No climbing or jumping from furniture.", "Completing the course safely matters more than speed."],
    ending: "Finish when everyone completes the final course once.",
    safetyNotes: ["Adult supervision is required. Remove trip hazards and avoid wet or uneven ground."],
    variations: [{ title: "Low mobility", description: "Use reaching, rolling, and target stations." }, { title: "Cooperative", description: "Move a beanbag through the course as a team." }],
    searchKeywords: ["outside", "energy", "course"]
  },
  {
    ...common, id: "g6", slug: "blanket-island", title: "Blanket Island",
    summary: "Work together to fit the whole crew on a shrinking island.",
    minPlayers: 3, maxPlayers: 10, minAge: 5, maxAge: null, mixedAgeSuitability: "high",
    durationMinutes: { min: 10, max: 20 }, settings: ["indoor", "outdoor"], categories: ["teamwork", "party"],
    playStyle: "cooperative", activityLevel: "medium", noiseLevel: "moderate", messLevel: "none", spaceRequired: "medium", preparationMinutes: 2,
    equipment: ["One large blanket or sheet"], equipmentLevel: "household", accessibilityTags: ["visual-simple"],
    setup: ["Spread the blanket on a dry, non-slip surface.", "Explain that the blanket is the island."],
    instructions: ["Everyone steps onto the island.", "Step off while an adult folds one edge inward.", "Return and find a safe way for everyone to fit.", "Repeat only while everyone feels steady and comfortable."],
    rules: ["No lifting, pushing, or holding someone against their wishes.", "Every body part must stay on the blanket.", "Anyone may call stop."],
    ending: "Celebrate the smallest safe island the group reaches together.",
    safetyNotes: ["Use a non-slip surface and stop before players become crowded or unsteady."],
    variations: [{ title: "Seated alternative", description: "Use a tabletop paper island and fit shared objects on it." }, { title: "Story mode", description: "Name an imaginary creature spotted after each fold." }],
    searchKeywords: ["cooperative", "group", "blanket"]
  },
  {
    ...common, id: "g7", slug: "twenty-questions-junior", title: "Mystery Object",
    summary: "Ask clever yes-or-no questions to discover a secret everyday object.",
    minPlayers: 2, maxPlayers: 12, minAge: 6, maxAge: null, mixedAgeSuitability: "medium",
    durationMinutes: { min: 10, max: 20 }, settings: ["indoor", "outdoor"], categories: ["quiet", "educational"],
    playStyle: "either", activityLevel: "low", noiseLevel: "quiet", messLevel: "none", spaceRequired: "small", preparationMinutes: 0,
    equipment: [], equipmentLevel: "none", accessibilityTags: ["seated", "low-mobility", "low-noise", "visual-simple"],
    setup: ["Choose one player to think of a familiar object.", "Agree on a category if younger players need help."],
    instructions: ["Players take turns asking one yes-or-no question.", "The chooser answers honestly.", "After a question, a player may make one guess.", "Switch chooser after the object is discovered or 15 questions are used."],
    rules: ["The object must be familiar to the group.", "Only one question or guess per turn.", "Offer a hint after ten questions."],
    ending: "Play until everyone who wants to choose an object has had a turn.",
    safetyNotes: ["Avoid choosing private or upsetting subjects."],
    variations: [{ title: "Younger players", description: "Use animals only and allow either/or questions." }, { title: "Team play", description: "Work together to solve in ten questions." }],
    searchKeywords: ["guessing", "thinking", "travel"]
  },
  {
    ...common, id: "g8", slug: "paper-tower-team", title: "Paper Tower Team",
    summary: "Build the tallest free-standing tower with paper and a little tape.",
    minPlayers: 2, maxPlayers: 8, minAge: 7, maxAge: null, mixedAgeSuitability: "medium",
    durationMinutes: { min: 20, max: 45 }, settings: ["indoor"], categories: ["creative", "educational", "teamwork"],
    playStyle: "either", activityLevel: "low", noiseLevel: "moderate", messLevel: "low", spaceRequired: "small", preparationMinutes: 3,
    equipment: ["10 sheets of scrap paper per team", "Tape", "Ruler (optional)"], equipmentLevel: "household", accessibilityTags: ["seated", "low-mobility"],
    setup: ["Divide supplies evenly.", "Clear a flat building surface."],
    instructions: ["Give teams three minutes to plan.", "Build for ten minutes using only the provided materials.", "Hands off when time is called.", "Check whether each tower stands for ten seconds."],
    rules: ["The tower cannot attach to furniture or walls.", "Paper may be folded, rolled, or torn.", "Share tools safely."],
    ending: "Measure the standing towers and celebrate a design strength from each team.",
    safetyNotes: ["Adults should supervise scissors if added; this version does not require them."],
    variations: [{ title: "Cooperative", description: "Everyone builds one tower and tries to beat a height goal." }, { title: "Harder", description: "Make the tower hold a small toy." }],
    searchKeywords: ["stem", "building", "paper"]
  },
  {
    ...common, id: "g9", slug: "animal-charades", title: "Animal Charades",
    summary: "Move like a mystery animal while everyone else guesses.",
    minPlayers: 3, maxPlayers: 16, minAge: 4, maxAge: null, mixedAgeSuitability: "high",
    durationMinutes: { min: 10, max: 30 }, settings: ["indoor", "outdoor"], categories: ["active", "party", "creative"],
    playStyle: "either", activityLevel: "medium", noiseLevel: "moderate", messLevel: "none", spaceRequired: "medium", preparationMinutes: 0,
    equipment: [], equipmentLevel: "none", accessibilityTags: ["seated", "low-mobility", "visual-simple"],
    setup: ["Choose a safe acting area.", "Decide whether animal sounds are allowed."],
    instructions: ["One player silently chooses an animal.", "Act out how it moves or behaves.", "Other players take turns guessing.", "The first correct guess becomes the next actor, or simply rotate turns."],
    rules: ["No dangerous movements or climbing.", "Give everyone thinking time.", "Actors may ask for an animal idea from an adult."],
    ending: "Finish after everyone has acted at least once.",
    safetyNotes: ["Keep movements within each player’s comfortable range and clear the acting area."],
    variations: [{ title: "Seated play", description: "Use faces, arms, and animal sounds." }, { title: "Teamwork", description: "Two players act one animal together." }],
    searchKeywords: ["animals", "acting", "no supplies"]
  },
  {
    ...common, id: "g10", slug: "nature-bingo-walk", title: "Nature Bingo Walk",
    summary: "Explore outdoors and spot natural treasures on a shared bingo list.",
    minPlayers: 2, maxPlayers: 12, minAge: 4, maxAge: null, mixedAgeSuitability: "high",
    durationMinutes: { min: 20, max: 45 }, settings: ["outdoor"], categories: ["quiet", "educational", "teamwork"],
    playStyle: "cooperative", activityLevel: "low", noiseLevel: "quiet", messLevel: "none", spaceRequired: "large", preparationMinutes: 5,
    equipment: ["Paper and pencil, or a reusable checklist"], equipmentLevel: "household", accessibilityTags: ["low-noise", "visual-simple"],
    setup: ["Make a nine-item list: leaf, bird, smooth rock, cloud, flower, insect, seed, something yellow, and something moving.", "Choose a familiar safe route."],
    instructions: ["Walk together and look for each list item.", "Point, describe, or sketch what you see.", "Mark each discovery without picking living things.", "Pause to compare favorite finds."],
    rules: ["Stay with the group and within the named boundary.", "Look without disturbing wildlife.", "An adult handles all road crossings."],
    ending: "Finish when the group spots a row or completes the whole list.",
    safetyNotes: ["Use sun and weather protection, avoid unknown plants, and supervise near roads or water."],
    variations: [{ title: "Accessible route", description: "Choose a paved route and allow distant sightings." }, { title: "No paper", description: "Remember three discoveries together." }],
    searchKeywords: ["nature", "walk", "scavenger"]
  }
];

export const games: Game[] = [...baseGames, ...additionalGames];

export function getGame(slug: string) {
  return games.find((game) => game.slug === slug);
}
