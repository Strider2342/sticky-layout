# AGENTS.md

## Project intent
This Angular app implements a highly structured, scroll-heavy layout with multiple sticky regions and independently scrollable panes. Preserve the scroll behavior carefully when changing markup, styles, or component structure.

## Layout overview
The page has two major areas:

1. **Sticky header**
   - Three stacked sections:
     - **Top section**
     - **Cover section**
     - **Bottom section**
   - While scrolling, the **cover section scrolls away with the page content**.
   - The **top section stays pinned to the top**.
   - The **bottom section sticks directly below the top section**.
   - Treat the header as a single coordinated sticky system, not as independent random sticky blocks.

2. **Content card**
   - A large rounded card with padding from the viewport edges on all sides.
   - The card may be taller than the viewport.
   - The card is split into **three horizontal sections**:
     - **Left column**: page navigation list
     - **Center column**: page content
     - **Right column**: comment sidebar

## Sticky and scrolling behavior

### Main header
- Keep the header layout stable across scroll states.
- Do not break the relationship between top, cover, and bottom sections.
- The bottom header section must remain visually attached to the top header section.
- The cover section should be allowed to move away naturally with scrolling.

### Left column: page list
- The left column contains a header and a list of pages.
- The list should be independently scrollable.
- The list header should stick beneath the main header area as the user scrolls.
- The list must remain usable when content is taller than the viewport, including reaching the bottom items.
- Avoid making the entire left column scroll if only the list content should scroll.

### Center column: page content
- The center column scrolls normally.
- It has its own header that should stick below the main app header.
- The page content area should remain readable and not be trapped inside unnecessary nested scroll containers.

### Right column: comment sidebar
- The right column contains:
  - a header
  - a comment list area
  - an input section at the bottom
- The **input section must always remain visible**.
- The **comment list must be fully scrollable** so every comment can be reached.
- When the main content scrolls fully upward, the input section should sit at the bottom of the content card, not disappear off-screen.
- The sidebar should be built so that only the comment list scrolls, while the header and input stay fixed within the column.

## Implementation guidance
- Prefer CSS layout primitives such as **flex** and **grid** before introducing JavaScript scroll management.
- Use `position: sticky` only where the behavior is truly meant to stick relative to the scrolling container.
- Be careful with nested overflow containers; they can break sticky behavior if applied incorrectly.
- Ensure any sticky element has the correct ancestor scroll context.
- Avoid setting `overflow: hidden` on ancestors unless it is required and tested.
- When introducing wrappers, verify they do not interfere with sticky positioning.

## Angular-specific guidance
- Keep layout state in the template and CSS when possible.
- Avoid component logic for scroll positioning unless absolutely necessary.
- If scroll containers are needed, make them explicit and narrowly scoped.
- Prefer reusable structural components for:
  - main header sections
  - left navigation list
  - center page content
  - right comment panel

## Styling guidelines
- Preserve the rounded card look and side padding.
- Maintain clear visual separation between the three content columns.
- Use consistent spacing between sticky headers and scrollable regions.
- Make sure the layout remains usable on smaller screens, even if the desktop layout is primary.

## Testing checklist
Before merging changes, verify:
- The cover section scrolls away while the top and bottom header sections remain pinned together.
- The left page list can scroll independently to both top and bottom.
- The center content scrolls normally and its header sticks correctly.
- The comment sidebar input remains visible at all times.
- The full comment list can be reached by scrolling.
- The layout still works when the content card is taller than the viewport.
- Sticky behavior still works after route changes, resizing, and dynamic content updates.

## Change caution
If you modify the DOM structure around sticky elements, re-test the entire scroll interaction set immediately. Small wrapper changes can break this layout.

