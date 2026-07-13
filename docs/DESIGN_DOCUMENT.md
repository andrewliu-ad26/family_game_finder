# Family Game Finder — Product Design Document

**Status:** Initial product definition  
**Version:** 1.0  
**Last updated:** July 13, 2026  

## 1. Product summary

Family Game Finder is a mobile-first website that helps parents and caregivers quickly discover games appropriate for the people, place, time, and materials available to them.

Visitors provide a few details—such as group size, children's ages, indoor or outdoor setting, desired activity, and available supplies—and receive ranked recommendations. Each recommendation includes clear instructions, rules, safety guidance, and variations for different ages and abilities.

The first release will use a curated game catalog and a transparent rules-based recommendation engine. It will not require an account and will not collect personal information from children.

## 2. Product goals

### Primary goals

- Help a family find a suitable game in less than one minute.
- Make game instructions easy to understand while supervising children.
- Provide useful recommendations for mixed-age groups.
- Minimize the supplies and preparation needed to begin playing.
- Build trust through curated content, clear safety notes, and explainable recommendations.

### Secondary goals

- Encourage families to try new kinds of play.
- Make strong recommendations available for rainy days, small spaces, and no-supply situations.
- Let visitors save, share, and print games without creating an account.
- Create a structured catalog that can later support personalization, localization, and conversational search.

### Non-goals for the MVP

- A social network for children or parents
- Public profiles, messaging, or user-generated reviews
- AI-generated games published without editorial review
- Native iOS or Android applications
- Personalized recommendations based on behavioral profiling
- A full event- or party-planning platform

## 3. Audience

### Primary users

- Parents or caregivers looking for an immediate activity
- Families with children of different ages
- Adults planning a playdate, birthday gathering, or family night

### Secondary users

- Teachers, camp leaders, babysitters, and youth-group organizers
- Relatives who need age-appropriate activities during visits or holidays

### Core user needs

- “I need something everyone can play right now.”
- “I need an indoor game that will not damage the room.”
- “I have children of different ages and do not want anyone left out.”
- “I want a game that uses only items already in the house.”
- “I need rules I can understand at a glance.”

## 4. Design principles

1. **Start playing quickly.** Ask only what materially changes the recommendations.
2. **Be useful before being clever.** Clear filters and curated content take priority over novelty.
3. **Explain every match.** Show why each game is suitable for the family's inputs.
4. **Design for real family conditions.** Assume distraction, one-handed phone use, mixed ages, noise, and limited preparation time.
5. **Keep children safe and private.** Do not solicit children's names, birthdays, photos, locations, or contact information.
6. **Support different bodies and abilities.** Include seated, low-mobility, low-noise, and cooperative alternatives where appropriate.
7. **Avoid dead ends.** If no exact matches exist, clearly explain which constraint can be relaxed.

## 5. Experience overview

### Primary journey

1. The visitor arrives on the homepage.
2. The visitor completes a short game-finder form.
3. The system filters incompatible games and ranks the remaining games.
4. The visitor reviews recommendation cards and sees why each game matches.
5. The visitor opens a game and follows its setup, instructions, and rules.
6. The visitor may save, share, print, or choose a similar game.

### Search inputs

#### Required

- Number of players
- Age range of children
- Indoor, outdoor, or either

#### Optional

- Available time: under 10, 10–20, 20–45, or over 45 minutes
- Desired type: active, quiet, creative, educational, teamwork, party, or surprise me
- Equipment: none, household items, or specific supplies
- Activity level: low, medium, or high
- Noise level: quiet, moderate, or loud is acceptable
- Space: small, medium, or large
- Play style: cooperative, competitive, or either
- Accessibility: seated play, low mobility, visual simplicity, or other supported attributes

Only the required questions appear initially. Optional refinements remain available under a clearly labeled control so the experience does not feel like a long survey.

## 6. Information architecture

| Route | Purpose |
| --- | --- |
| `/` | Homepage, quick finder, and featured collections |
| `/games` | Search results and full browse/filter experience |
| `/games/[slug]` | Complete instructions and rules for one game |
| `/collections/[slug]` | Curated groups such as rainy-day or no-supply games |
| `/favorites` | Games saved on the current device |
| `/about` | Product purpose, editorial policy, safety, and privacy |

Possible later routes include `/suggest-a-game`, an authenticated editorial area, and localized versions of the catalog.

## 7. Page designs

### 7.1 Homepage

The first viewport centers the game finder instead of a large promotional hero.

**Primary message**

> Find a game everyone will enjoy.

**Supporting message**

> Tell us who's playing and what kind of day you're having. We'll find games that fit.

**Content order**

1. Brand and minimal navigation
2. Headline and short explanation
3. Quick game-finder form
4. Primary “Find games” action
5. Popular collections
6. Short explanation of how recommendations work
7. Trust, safety, and accessibility statement
8. Footer navigation

Popular collections should include realistic entry points such as:

- Rainy Day Games
- No-Supplies Games
- Mixed-Age Favorites
- Burn Off Some Energy
- Quiet Games Before Bed
- Games for Small Spaces

### 7.2 Results page

The results page preserves the current criteria and makes them easy to edit.

**Header behavior**

- Summary such as “12 games for 5 players, ages 6–11, indoors”
- Editable filter chips
- Sort control with “Best match” as the default
- Clear-all action

**Recommendation card**

- Game title and one-sentence description
- Match reason
- Age range
- Player range
- Duration
- Indoor/outdoor label
- Activity and noise indicators
- Equipment summary
- Favorite action
- “View game” action

Cards should prioritize decision-making information rather than decorative imagery. All key labels must be understandable without relying on color alone.

**No exact matches**

The page should not display a generic empty state. It should suggest the smallest useful relaxation, such as:

> No games match every choice. These games fit your group and ages if you allow household supplies.

### 7.3 Game detail page

The top of the page should help the adult decide whether to play before reading the full instructions.

**Overview panel**

- Title and short description
- Why it matches the current search, when applicable
- Ages, player count, time, location, activity, noise, space, and materials
- Save, share, and print actions

**Instruction order**

1. What you need
2. Before you start
3. How to play
4. Rules
5. How the game ends or how a winner is determined
6. Safety notes
7. Variations by age
8. Cooperative, easier, harder, seated, or low-noise alternatives
9. Similar games

Use numbered steps, short paragraphs, and visible section headings. A persistent “Start playing” contents control may be added on long pages.

### 7.4 Favorites

- Store favorites locally for the MVP.
- Explain that favorites remain on the current device.
- Let visitors remove, share, or print saved games.
- Do not require account creation.

## 8. Visual direction

### Desired character

The site should feel playful, warm, capable, and calm. It should appeal to adults making decisions for children rather than resemble a visually noisy children's entertainment site.

### Color direction

- Warm cream for primary backgrounds
- Sky blue for navigation and informational elements
- Sunshine yellow for highlights
- Coral for energetic accents
- Grass green for positive states and outdoor cues
- Dark navy or charcoal for high-contrast body text

Colors must meet WCAG contrast requirements. Meaning must never be communicated through color alone.

### Typography

- Friendly rounded display type for headings
- Highly readable sans-serif for instructions and controls
- Minimum 16px body text
- Generous line height for instructions
- Clear hierarchy without excessive font sizes or weights

### Components

- Rounded cards with restrained shadows or borders
- Large, labeled form controls
- Minimum 44×44px interactive targets
- Filter chips with clear selected states
- Consistent pictograms for players, time, location, activity, and supplies
- Prominent primary actions and quiet secondary actions

### Responsive behavior

- Design for phone widths first.
- Use a single-column questionnaire on phones.
- Allow results filters to open in a drawer or sheet on small screens.
- Use a wider results grid on tablets and desktops.
- Keep critical instructions readable without horizontal scrolling.

## 9. Recommendation system

### Design approach

The MVP uses two stages: eligibility filtering and weighted ranking. This keeps results predictable, testable, and explainable.

### Stage 1: Eligibility filtering

Remove games that violate hard constraints:

- Requested player count is outside the game's supported range.
- Children's ages fall outside the safe supported range.
- The requested setting is incompatible.
- Required equipment is unavailable.
- A requested accessibility requirement is unsupported.

Age evaluation must consider every participating child, not only the average age.

### Stage 2: Weighted ranking

Rank eligible games using a normalized score. An initial weighting can be:

| Signal | Weight |
| --- | ---: |
| Age fit, including mixed-age suitability | 30% |
| Desired game type | 20% |
| Duration fit | 15% |
| Equipment convenience | 10% |
| Activity-level fit | 10% |
| Space and noise fit | 10% |
| Editorial quality or popularity | 5% |

These values are product defaults and should be adjusted after observing real searches and usability tests.

### Match explanations

The interface should generate short explanations from structured attributes, not from unverified free-form AI output. Examples:

- “Great for five players and works well across ages 6–11.”
- “Fits your 20-minute limit and needs no supplies.”
- “A quieter indoor choice for a small space.”

### Fallback strategy

If fewer than three exact recommendations exist:

1. Keep player count and safety-related age rules fixed.
2. Preserve explicit accessibility requirements.
3. Relax preference signals one at a time.
4. Clearly label the relaxed condition.
5. Never recommend an unsafe age or environment mismatch merely to fill the page.

## 10. Game data model

```ts
type Game = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  minPlayers: number;
  maxPlayers: number | null;
  minAge: number;
  maxAge: number | null;
  mixedAgeSuitability: "low" | "medium" | "high";
  durationMinutes: { min: number; max: number };
  settings: Array<"indoor" | "outdoor">;
  categories: GameCategory[];
  playStyle: "cooperative" | "competitive" | "either";
  activityLevel: "low" | "medium" | "high";
  noiseLevel: "quiet" | "moderate" | "loud";
  messLevel: "none" | "low" | "medium" | "high";
  spaceRequired: "small" | "medium" | "large";
  preparationMinutes: number;
  equipment: EquipmentItem[];
  equipmentLevel: "none" | "household" | "special";
  accessibilityTags: AccessibilityTag[];
  setup: string[];
  instructions: string[];
  rules: string[];
  ending: string;
  safetyNotes: string[];
  variations: GameVariation[];
  searchKeywords: string[];
  editorialStatus: "draft" | "review" | "published" | "archived";
  reviewedAt: string;
};
```

Content should initially live in a structured, version-controlled format. A hosted database and editorial interface can be introduced when the catalog or editing team grows.

## 11. Content standards

Every published game must:

- Be playable using only the materials listed.
- State a realistic player and age range.
- Include unambiguous setup and numbered instructions.
- Explain how play ends, including games with no winner.
- Identify known physical, choking, allergy, water, traffic, or supervision risks.
- Avoid stereotypes, humiliation, exclusion, and forced physical contact.
- Include adaptations when reasonable.
- Be reviewed by an adult editor before publication.

The initial catalog should contain 50–100 thoroughly reviewed games. Catalog breadth should not come at the expense of clarity or safety.

## 12. Accessibility requirements

- Target WCAG 2.2 Level AA.
- Provide complete keyboard navigation.
- Use semantic headings, landmarks, lists, and form labels.
- Announce updated result counts to assistive technology.
- Maintain visible keyboard focus.
- Do not rely on hover, color, icons, or motion alone.
- Respect reduced-motion preferences.
- Keep instructions understandable at approximately an eighth-grade reading level or below.
- Support zoom and text resizing without loss of content.
- Include meaningful accessibility metadata for games, not merely site-level compliance.

## 13. Privacy and safety

- Do not ask for children's names, exact birthdays, photos, addresses, school information, or contact details.
- Represent ages as a range or anonymous list used only for the current recommendation.
- Store favorites and recent criteria on the device in the MVP.
- Use privacy-conscious analytics with no advertising profiles.
- Avoid third-party advertising in the children's activity experience.
- Publish a concise privacy explanation for caregivers.
- Make clear that safety notes supplement rather than replace adult supervision and judgment.

If accounts, community submissions, or behavioral personalization are introduced later, they require a separate privacy and child-safety review before implementation.

## 14. Technical architecture

### MVP

- Responsive React and TypeScript frontend
- Static or server-rendered game pages for performance and search visibility
- Structured game catalog stored with the application
- Pure, independently tested recommendation module
- Device-local favorites and recent search preferences
- Print stylesheet for game instructions
- Privacy-conscious product analytics

### Architectural boundaries

- UI components must not contain recommendation scoring logic.
- Recommendation functions should accept structured criteria and return scored games plus explanation codes.
- Display copy should translate explanation codes into readable messages.
- Game validation should run during development or build time.
- Content rendering must safely handle only approved structured content.

### Later capabilities

- Hosted relational database for games, revisions, and collections
- Authenticated editorial workflow
- Anonymous aggregate popularity signals
- Optional user accounts for cross-device favorites
- Multilingual content and localized recommendations
- AI-assisted conversational search grounded exclusively in published game records

## 15. Search visibility and sharing

- Give each game a stable, descriptive URL.
- Provide unique titles and summaries for game and collection pages.
- Add structured data where appropriate for instructional content.
- Generate a sitemap and canonical URLs.
- Include a social preview representing the actual product identity.
- Ensure shared game links work without authentication.
- Make printed instructions omit navigation and nonessential decoration.

## 16. Analytics and success metrics

### Primary metric

- Percentage of completed searches followed by opening a recommended game

### Supporting metrics

- Search completion rate
- Median time from homepage arrival to game-detail view
- Percentage of searches returning at least three exact matches
- No-result and relaxed-result rates
- Favorites, shares, and prints per game view
- Repeat visits
- Most-used filters, collections, and age ranges
- Recommendation positions that receive game-detail views

Do not collect more detailed user information than is needed to answer product questions.

## 17. Quality strategy

### Recommendation tests

- Exact player-count boundaries
- Open-ended maximum player counts
- Youngest and oldest supported ages
- Mixed-age groups
- Multiple simultaneous filters
- No-match fallback order
- Safety and accessibility constraints that must never relax
- Stable ranking when scores are equal

### Interface tests

- Complete the finder using keyboard only.
- Edit criteria from the results page.
- Save and remove favorites.
- Share and print a game.
- Recover gracefully from unavailable local storage.
- Use the site at common phone, tablet, and desktop sizes.

### Content tests

- Validate required fields and permitted values.
- Detect duplicate IDs and slugs.
- Detect missing rules, ending conditions, or review dates.
- Confirm all linked collections and similar games exist.
- Manually review every initial game for clarity and safety.

## 18. Delivery plan

### Phase 1 — Product definition and content model

**Estimated duration:** 2–3 working days

- Confirm the audience and MVP boundaries.
- Finalize filter vocabulary and content standards.
- Implement the game schema and validation rules.
- Draft 10 representative games covering different scenarios.
- Prototype the scoring system using sample family searches.

**Exit criteria:** The sample catalog can produce credible, explainable recommendations for the agreed test scenarios.

### Phase 2 — UX and visual design

**Estimated duration:** 3–5 working days

- Create mobile-first wireframes for the homepage, results, game details, and favorites.
- Establish the visual system and reusable component states.
- Test the questionnaire with several parents or caregivers.
- Revise confusing labels and optional filters.

**Exit criteria:** Users can move from arrival to a suitable game without assistance.

### Phase 3 — MVP implementation

**Estimated duration:** 1–2 weeks

- Build the application shell and responsive navigation.
- Implement the finder and results filters.
- Implement eligibility, scoring, explanations, and fallback behavior.
- Build game, collection, and favorites pages.
- Add sharing, printing, metadata, and analytics.
- Add automated validation and recommendation tests.

**Exit criteria:** All MVP journeys function with the representative catalog across supported screen sizes.

### Phase 4 — Initial catalog

**Estimated duration:** 1–2 weeks, parallel with implementation

- Produce and review 50–100 games.
- Add age, accessibility, safety, and equipment metadata.
- Create the initial featured collections.
- Test catalog coverage against realistic searches.

**Exit criteria:** Common family scenarios return at least three strong recommendations whenever safe options exist.

### Phase 5 — Validation and launch

**Estimated duration:** 3–5 working days

- Conduct accessibility, usability, content, and device testing.
- Review analytics and privacy configuration.
- Fix weak-result and empty-result scenarios.
- Verify performance, sharing, printing, and search metadata.
- Publish and monitor the first release.

**Exit criteria:** The release meets the MVP acceptance criteria below and has no known critical accessibility, safety, or functional defects.

## 19. MVP acceptance criteria

- A visitor can obtain recommendations using only player count, child ages, and setting.
- The median finder completion time in usability testing is under 30 seconds.
- Every result includes a readable match explanation.
- Safety-related age, environment, and accessibility requirements are never silently relaxed.
- Every published game includes materials, setup, instructions, rules, ending conditions, and safety review.
- Visitors can edit filters without restarting the search.
- Visitors can favorite, share, and print games without an account.
- The essential experience works with keyboard navigation and assistive technology.
- The site works at supported phone, tablet, and desktop sizes.
- The initial catalog provides useful coverage for the agreed family scenarios.

## 20. Risks and mitigations

| Risk | Mitigation |
| --- | --- |
| Too many questions cause abandonment | Require only three inputs and progressively disclose refinements |
| Results feel arbitrary | Show match reasons and keep ranking rules deterministic |
| Mixed-age recommendations are unsafe or frustrating | Evaluate every child's age and add explicit mixed-age suitability |
| Catalog metadata is inconsistent | Use a strict schema, automated validation, and editorial review |
| Few results for constrained searches | Use a controlled relaxation strategy and explain each compromise |
| Instructions are hard to follow during play | Use short numbered steps, print styles, and usability testing |
| Accessibility becomes a superficial site filter | Encode concrete game-level accessibility attributes and adaptations |
| AI introduces invented or unsafe rules | Keep published content curated; ground any later AI feature in approved records |
| Scope expands before launch | Hold accounts, reviews, submissions, and personalization for later phases |

## 21. Decisions still to make

- Final product name and brand identity
- Geographic and language scope of the first catalog
- Exact minimum and maximum supported ages
- Whether adults count toward player totals by default
- Treatment of games with teams or an adult facilitator
- Initial accessibility vocabulary and editorial review method
- Whether popularity affects MVP rankings or begins after sufficient usage data exists
- Who owns content review and how frequently published games are re-reviewed

## 22. Recommended first implementation milestone

Build a vertical prototype using 10 representative games. It should include the homepage finder, real ranking behavior, a results page, and one complete game-detail template. Test it with at least five realistic scenarios before expanding the catalog or adding secondary features.

Suggested scenarios:

1. Two children, ages 4 and 7, indoors, 15 minutes, no supplies
2. Five players, ages 6–11, outdoors, active, 30 minutes
3. Three players, ages 8–10, quiet, small space
4. Eight mixed-age players, cooperative, household supplies
5. Four players, seated play, low noise, 20 minutes

This milestone will reveal whether the data model, language, and recommendation rules are strong enough before substantial content production begins.
