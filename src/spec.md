# Specification

## Summary
**Goal:** Build a luxury marketing site for HNK Farm with a styled homepage, Collection/Product pages, Journey page, and Direct Circle/Contact/reservation flows backed by persisted form submissions.

**Planned changes:**
- Create a global luxury layout with transparent-to-solid header on scroll (serif “HNK Farm” logo, nav links, muted-gold hover underline, “Reserve Harvest” CTA) and a minimal luxury footer.
- Implement the homepage sections in the specified order (Hero, Orchard House story, Collection tabs/grid, Ritual of Growth timeline preview, Founders, Direct Circle, Testimonials, final reservation CTA) using the defined luxury theme and micro-interactions.
- Add scroll/reveal animations (section fade-ins, sequential timeline reveals, subtle parallax) with reduced-motion consideration.
- Create dedicated pages: Journey (4-phase full-bleed editorial), Collection listing, Product Detail (two-column layout with quantity + “Confirm Reservation” and below-the-fold editorial blocks), Direct Circle (form), and Contact.
- Add static product data for Apple/Pear/Plum (harvest window, tasting notes, images, limited-harvest flag) and wire it to tabs, grid, and product detail routing.
- Implement reservation and Direct Circle form submission UX (validation, success/confirmation states) and route CTAs into the reservation entry point.
- Add backend persistence and listing methods for Direct Circle requests and harvest reservation records (upgrade-safe storage as needed).

**User-visible outcome:** Visitors can browse a luxury-styled HNK Farm site, explore seasonal collections and product details, submit Direct Circle access requests and contact info, and confirm harvest reservations that are saved in the backend with clear on-screen confirmations.
