# Design foundation

The shared UI package exports semantic CSS tokens and the headings and links used by the preview. The visual baseline uses sandstone surfaces, charcoal text, and bronze interaction accents. Stone serves as a subtle divider. Army, Air Force, and Navy colours are reserved for service identification. Use their names as text and treat their colours as supplementary signals.

Use the darkened bronze token for interactive text on sandstone, and pair essential borders with the strong border token. Inverse experiences use light text and an explicit light focus ring. The prototype applies a dark scrim wherever it places foreground text over the landscape.

Spacing follows a quarter-rem base with a fluid page gutter. The typography scale spans captions, body copy, section headings, and the display headline. Layout uses the 40rem and 64rem breakpoints and fluid sizes between them. Motion defaults to short eased transitions, with reduced-motion preferences disabling decorative movement.

## Typography previews

Start the web app with `corepack pnpm --filter @ssb-diaries/web dev`, then open `/preview/typography-a` for Cormorant Garamond and Inter or `/preview/typography-d` for Fraunces and Manrope. The routes share their layout, copy, and environment. Their variable fonts are self-hosted from OFL-licensed Fontsource packages. Both routes return 404 in production.

The preview feature owns the scene composition. Five deterministic terrain meshes provide foreground, valley, and distant ridges. A separate material adds rock strata, and a sky shader supplies sunrise colour and atmospheric glow. The camera rig responds to mouse position and native scroll progress. The WebGL canvas loads on visibility, draws on demand, and lowers its resolution during interaction. Reduced motion keeps the scene static, and unavailable or lost WebGL reveals the CSS backdrop behind the HTML content.
