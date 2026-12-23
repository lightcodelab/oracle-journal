# Roadmap

## Manual member joining flow
- [x] Let an existing manually added member sign in on the joining form and continue to payment
- [x] Keep ordinary sign-in directed to the Temple and verify both paths without completing a payment

## Exact playlist audio selection
- [x] Bind every audio button to its own recording and show its track name
- [x] Verify second-recording saves, playlist playback, failure handling and regression tests

## Payment renewal safeguards
- [x] Prevent duplicate signup and overlapping subscription checkouts
- [x] Enforce 24-hour renewal grace and overdue billing-only login
- [x] Enable secure manual settlement of the existing subscription invoice
- [x] Pass live 24-hour boundary checks, ownership tests and duplicate-membership tests; deploy billing functions; verify signed-in account and simulated overdue navigation
- [ ] Verify real overdue invoice payment and restored access — requires an approved overdue member session and payment; no real charge was submitted

## Subscription invoice downloads
- [x] Add owner-bound invoice listing and PDF retrieval
- [x] Show invoice downloads on My Profile and My Account, including past subscriptions
- [x] Pass ownership tests, verify signed-in empty history, unauthorized denial, and sample PDF download on desktop/mobile
- [ ] Verify a real Stripe PDF download — requesting user's account has no subscription invoices; requires a paying member's approved test session

## Admin card selector
- [x] Keep the card dropdown within the preview and verify cards 1 and 2 can be selected

## Sacred Spreads Revelations alignment
- [x] Share Revelations' visible guiding questions and quiet pre-draw invitation
- [x] Add Reveal, Regulate and Evidence Locker reflections to live and saved spreads
- [x] Share the soft, confronting reading voice while weaving every card through the spread's theme
- [x] Deploy both generators; verify signed-in question choices and isolated reflection save/reopen without creating or modifying personal readings (fresh AI prose intentionally not generated)

## Revelations
- [x] Automatically sync Sacred Rewrite card edits to deepening lesson titles and teaching; all 63 aligned, editor save and lesson readback verified, 13 tests passed without generating personal readings
- [x] Refine reading instructions for relevant imagery, distinct paragraphs, effortless openings and a sustained older evidence moment; deployed both generators, confirmed paragraph preservation and passed existing tests without generating a personal reading
- [x] Align card 37's deepening lesson with the current admin-edited Watchtower card material; all nine stale lesson titles corrected from their current card records
- [x] Connect each drawn card's verified deepening lesson and stored question to generation without changing the approved voice; all 63 lesson matches verified, 16 tests passed, generator deployed without creating personal readings
- [x] Add Phase 2 reflection and private saved Reading / Phase 1 / Phase 2 / Phase 3 tabs
- [x] Limit Revelations profile navigation and verify existing private records; isolated save/reopen test leaves personal answers unchanged
- [x] Create the single-card Sacred Rewrite page and guided Evidence Locker
- [x] Enforce draw restrictions and persist reading/answers privately
- [x] Redirect free signup and return links; connect existing membership checkout
- [x] Test rules and verify signed-in question selection and phone layout without saving test data to a member account

## Home practice shortcuts
- [x] Confirm the broken practice destinations and missing deck anchor while signed in
- [x] Link Devotion shortcuts to the existing category pages and restore the deck anchor
- [x] Verify the corrected shortcuts while signed in without creating member records

## Door sections and content placement
- [x] Add ordered sections and persistent placement options
- [x] Add Door and section choices to all four editors and location filters
- [x] Display assigned items beneath coloured, lined Door sections
- [x] Verify placement saving and all three Door pages without creating member records

## Newly tagged discovery
- [x] Include only newly created tags from all available catalogues; exclude assignment activity
- [x] Verify Gastro appears and opens its search results

## Smooth card drawing
- [x] Replace the erratic shuffle with a centered rotation and gentle settled motion
- [x] Wait for card backs and selected faces to load and decode before animation
- [x] Verify delayed images, reveal, repeat draws and reduced motion

## Simple membership signup
- [x] Create a banner-only signup page with membership features and monthly pricing
- [x] Connect the form to the existing account creation and Stripe monthly checkout
- [x] Verify the public page and monthly checkout intent; no real signup or payment submitted

- [x] Replace and recompose the public hero with the approved photograph
- [x] Reorder and rebuild the landing-page sections
- [x] Restore actionable pre-opening membership CTA
- [x] Verify responsive layout, interaction paths, and build health
- [x] Rewrite the Living Pattern Orientation and Becoming course for the unified Pattern Record model
- [x] Route public-page calls to action through membership pricing before signup
- [x] Clarify the account-to-payment step on account creation

- [x] Add Sacred Spreads landing shuffle and deal animation
- [x] Generate a shared reading automatically after the final card reveal
- [x] Save and reopen generated readings with their spreads
- [x] Verify Sacred Spreads generation, access, persistence, and responsive states

## Free reading opt-in funnel
- [x] Free-account fields, access rule, and one-saved-reading cap in the database
- [x] Server-side free card draw that keeps decks closed
- [x] Free sign-up landing page at /free-reading with newsletter consent
- [x] Free offer section on the public sales page
- [x] Spread gating: one Past, Present, Future reading, other spreads locked
- [x] Server enforcement and stamping in the reading function
- [x] Welcome email and MailerLite free-signup group sync
- [ ] Set MAILERLITE_FREE_GROUP_ID if a separate free-signup list is wanted (falls back to the existing group)
- [x] Verify signup, one reading, refusal of a second, locked spreads, members unaffected

## Card image dimensions
- [x] Standardise every card face across all decks to 1050 × 1500 pixels
- [x] Verify all card-face files and preview rendering
- [x] Standardise every displayed card-face frame to 7:10 on desktop and mobile

## Four Door structure
- [x] Make Remembrance card-focused and move the Rites into Devotion
- [x] Add the Door of Becoming for Alchemy of Becoming courses
- [x] Add Becoming to the Temple door grid and course navigation
- [x] Verify the four Door pages, course links, preview locks, and build health

## Admin image editing
- [x] Add a protected catalogue for fixed content artwork
- [x] Add the shared admin replacement control with upload and image-library choices
- [x] Enable editing for Door artwork, primary banners, and content thumbnails
- [x] Verify admin replacement controls, member-only presentation, and responsive layouts

## Join page photo layout
- [x] Show the whole photo with no trimming at any screen width
- [x] Place Join The Temple and Create your Account side by side with the photo full width underneath
- [x] Verify the photo is uncropped and the edit control works on phone, tablet and desktop widths

## Sacred Rewrite clearing audio
- [x] Upload both batches and allocate all 63 recordings by card number; preserve card titles (confirmed)
- [x] Add Guided Audio Journey player, playlist support and card editor upload/preview/download
- [x] Synchronise clearing audio to companion lessons without replacing other lesson audio
- [x] Verify card editor upload/save/download, card and playlist playback, companion playback/save, phone/desktop layouts and all 63 MP3 files

## Internet-connection notices on content sections
- [x] Add a shared internet-connection note and offline detection
- [x] Show the connection line when the device is offline; keep a "still being prepared" line when a section truly has no content
- [x] Cover Remembrance and Devotion section pages, Rites, Alchemy courses, Becoming courses and Companion Courses
- [x] Verify offline and empty states in the preview: standing note on sections with content, "still being prepared" when empty, connection line when offline
- [x] Re-open the $35 AUD monthly founding offer with no end date
