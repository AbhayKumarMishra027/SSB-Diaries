# Product architecture

SSB Diaries is an independent defence aspirant ecosystem. **Every Journey Has a Story.** The public experience builds curiosity and confidence. The member workspace helps aspirants make repeatable daily progress before, between, and after attempts.

| Pillar   | Outcome                                             | Primary surfaces                              |
| -------- | --------------------------------------------------- | --------------------------------------------- |
| Explore  | Understand academies and entry opportunities        | Public experience, Navigator                  |
| Connect  | Find peers and learn from shared experiences        | Community and messaging                       |
| Prepare  | Practise and plan the next attempt                  | Forge and workspace                           |
| Document | Reflect privately and choose what to share          | Journey Book                                  |
| Grow     | See progress over time and build sustainable habits | Dashboard, milestones and preparation history |

## Public experience

The public landing page uses cinematic scroll and licensed editorial photography. Academy exploration introduces five interactive 3D spheres for NDA, IMA, AFA, OTA and INA. Hover introduces each sphere, touch and keyboard controls offer the same entry points, and cinematic transitions respect reduced motion. Each academy has a dedicated, linkable page. Selected opportunities, resources and published community stories can be read without joining.

## Community and messaging

Community owns public profiles and chosen publications. Follow and unfollow are immediate and require no approval. One personalised feed combines text, photographs, videos, stories, discussions, polls and milestones. An adaptive composer exposes relevant fields for each content type. Short videos belong in the same feed. Direct messages use a separate message-request inbox for contacts without an established conversation. Block, mute, report and moderation operate across feeds, profiles and messages.

## Personal workspace

A personalised dashboard links to the private Journey Book, planner, countdowns, fitness goals and preparation history. Users explicitly publish a diary entry to community as a separate publication. Editing or deleting a private entry and changing its publication are distinct actions with clear controls. Milestone-based achievements recognise progress without leaderboards or pressure. Priority-aware notifications and global search respect visibility rules across discovery surfaces.

## Navigator

Navigator owns the opportunity directory, Eligibility Navigator, Entry Tracker, saved opportunities, reminders, future attempt estimates, Defence Brief and Knowledge Library. Entries carry an official source and last-verified timestamp. Estimates show assumptions, reference dates and uncertainty. The source notice remains authoritative.

## Forge

Forge supports individual practice and structured mock SSB. It covers OIR, PPDT, TAT, WAT, SRT, SD, Lecturette, interview preparation and GTO familiarisation. Assessments and improvement feedback are private. Feedback describes practice and reflection. Official officer suitability and recommendation probability are outside its remit.

## Identity, privacy and safety

Identity owns Google and email-password authentication, sessions and progressive onboarding. Settings and the privacy centre expose visibility controls, data export, account deletion and session management. Public profiles and deliberate publications are public. Personal information, private diary entries, messages and assessments remain confidential. Enforce access in the owning API module before search indexing or notification delivery. Age-appropriate moderation includes safe defaults, reporting, blocking and escalation workflows. Detailed retention periods, age thresholds and escalation staffing remain product decisions.

## Release and commercial model

Private alpha and beta precede the public launch, which is planned after Forge. Launch is community-first, initially free with reasonable AI usage limits. Verified promotions must be clearly labelled. Premium features and paid mentorship follow evidence of demand and safe operation. Preparation Squads are deferred.

The current implementation defines these boundaries and UI foundations. Authentication, product data, and operational moderation are future milestones.
