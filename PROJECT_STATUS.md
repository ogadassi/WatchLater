# Project Status & Roadmap

This file contains the structured project status, completed milestones, and future roadmap tasks for the Watch Later Manager for YouTube extension. It is designed to be easily parseable by automated project tracking tools and CRMs.

---

## Metadata
```json
{
  "appName": "Watch Later Manager for YouTube",
  "shortDescription": "1-click adding/removing of YouTube videos to/from the Watch Later playlist.",
  "repository": "https://github.com/ogadassi/WatchLater",
  "chromeWebStoreId": "cipblemimaiffjenjhnplnegbembhgmc",
  "latestVersion": "1.9",
  "nextVersion": "1.10",
  "status": "Production-Active",
  "lastUpdated": "2026-12-25"
}
```

---

## Feature Matrix & Completed Missions
- [x] **1-Click Add Button Injections** - Automatically attaches custom action button next to the native 3-dots menus across YouTube homepage feeds, subscription pages, search results, and channel views.
- [x] **1-Click Remove Button Injections** - Attaches trash icon next to video list items in the main Watch Later playlist page (`/playlist?list=WL`) and the side queue panel (`/watch?list=WL`).
- [x] **Modern YouTube DOM Support (v1.1)** - Fully updated selectors to work with YouTube's modern `yt-lockup-view-model` component architecture.
- [x] **Stale DOM Sibling Resolving** - Switched reference query to live click-time resolution instead of caching DOM references at injection time to handle Polymer's DOM reuse and recycling.
- [x] **Lazy-Load Decoupling** - Solved the lazy-loaded 3-dots selector issue by anchoring buttons to static elements (like `.ytLockupMetadataViewModelMenuButton`, `#menu`, etc.) rather than requiring the 3-dots element to exist on page load.
- [x] **Invisible Programmatic Clicks** - Modifies the opacity/visibility of `ytd-popup-container` dynamically during programmatic selection to completely eliminate screen flash and popup flickering.
- [x] **Universal Language Recognition** - Inspects SVG paths (e.g. clock icon SVG data coordinates) instead of raw text strings to locate "Watch Later" / "Save" targets, providing seamless support for Hebrew, English, and other languages.
- [x] **Responsive Styling** - Synchronizes button styling and hover transitions natively with YouTube's native light and dark mode colors.
- [x] **Web Store Assets** - Design and bundle of custom forest-green icons in 16x16, 48x48, and 128x128 sizes.
- [x] **CWS Publication** - Successfully prepared zip packages and submitted version 1.1 to the Chrome Web Store.
- [x] **Dynamic Check & Inline Removal (v1.2)** - Checks whether videos are already in the Watch Later playlist on page load. Renders a green checkmark that turns into a red X on hover for instant 1-click removal.
- [x] **Media Controls Bar Integration (v1.6)** - Injects our exact Watch Later action button into YouTube's player control bar (`.ytp-right-controls`), with real-time video state sync, instant API add/remove, bolder icons, and seamless dark/light theme integration.
- [x] **Card Layout & Native Dedupe (v1.7)** - On grid cards (home, subscriptions, shelves) the add button sits beside the 3-dots instead of under it, so it stays inside cards with short titles. Skips injection on channel pages and on any card where YouTube renders its own Watch Later button.
- [x] **Toolbar Popup (v1.8)** - Short how-to, Ko-fi support link, and links to the source code and issue tracker.
- [x] **Optional Slide Animation (v1.9)** - A popup setting turns off the slide when removing rows from the Watch Later page.
- [x] **Rename & House Green (v1.10, not yet released)** - Renamed from "YouTube Watch Later Manager" to "Watch Later Manager for YouTube", so the name no longer opens with someone else's brand (decided 2026-12-25). Icon, popup and store pictures use the shared Forest green `#0F8A5F`. The "saved" check on YouTube stays `#2ECC71`, because the darker green is hard to see on the dark theme and the player.

---

## Project Backlog & Future Missions
- [ ] 
 
