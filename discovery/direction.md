# AESA Developers creative direction

## Design system

- **Brand:** AESA Developers. Supporting line: **Design · Build · Elevate**.
- **Palette:** ink `#0B0E10`, warm paper `#F6F3EE`, stone `#D9D3C9`, copper `#A8653F`, dark copper `#8A4F2E`. Let the supplied logo’s orange and silver guide accents. Verify every text/background pairing at AA contrast before shipping.
- **Type:** Inter Tight for headings and interface, Instrument Serif Italic for one short accent per heading, Inter for body copy. Self-host font files.
- **Layout:** 12-column grid, 8 px spacing base, 1320 px maximum width. Paper sections alternate with ink panels; thin rules and small dot labels make structure legible.
- **Images:** real AESA site stills first. Use architectural crops with honest captions. Keep concept visuals in a clearly separate section. Build one clean line-drawing-to-site-image reveal only when a matching real still is available; otherwise use a restrained image reveal.
- **Motion:** GSAP reveals/image scale with transform, opacity and clip-path, 200–600 ms. Apply reduced-motion preferences; no scroll hijacking or custom cursor. Use Framer Motion only in any React UI layer where component state transitions benefit from it; avoid duplicate animation ownership on the same element.

## Home wireframe

1. **Navigation:** brand mark/wordmark, Home, About, Services, Projects, Contact, and a WhatsApp “Let’s talk” pill. Full-screen mobile menu; optional fixed call/WhatsApp strip with reserved bottom space.
2. **Hero:** full-bleed, cinematic real project/site image with a subtle architectural line overlay. Eyebrow “Faridabad · Delhi NCR”. Headline “Spaces with purpose. *Built with intent.*” Support “Architecture, interiors and construction, from your first idea to work on site.” Primary WhatsApp/contact action “Start your project”; secondary “See our work”.
3. **About statement:** “Design is an idea. *Execution makes it real.*” Tight company description, then short functionality/design/execution principles.
4. **Selected work:** three real stills with truthful labels and no inferred client/project details. If there is no cleared real imagery, show an honest “Work in progress” or separate concept area.
5. **Services:** six generous editorial rows with visible image previews on touch and hover, each linking to its own service anchor.
6. **Image band:** wide real site image, notched edge, title “One vision. Many disciplines.” and compact service list.
7. **Process:** Discover, Concept, Detail, Execute, Handover; short current descriptions and one restrained drawing-to-built reveal if source imagery matches.
8. **People:** Sujal Goyal and Vinay Singla as text contacts only; no portraits unless approved images exist.
9. **Closing enquiry:** “Have a space in mind? *Let’s shape it together.*” with call and WhatsApp actions, followed by compact location/contact details.

## Stack integration direction

The requested tools are shown in a compact “Digital toolkit” panel on the About page, separate from AESA’s architecture/construction services: Linux (Vercel build environment), GSAP (scroll and image reveals), and Framer Motion (small React interface transitions). The site uses Astro, TypeScript, Tailwind CSS and static output on Vercel. Use a small React island for Framer Motion; assign each animated element to one animation library so GSAP and Framer Motion do not compete. Respect reduced motion throughout.
