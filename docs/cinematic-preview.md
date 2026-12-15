# Cinematic landing preview

Run `corepack pnpm --filter @ssb-diaries/web dev` and open `/preview/cinematic`. The production homepage and the earlier typography comparison routes remain independent. The cinematic route returns 404 in production.

## Scene and lifecycle

The opening and Calling chapters share a single canvas. Desktop places it beside the text. Tablet and phone viewports place it above the text and keep it sticky while those chapters scroll. The rest of the page uses HTML and editorial images.

Terrain starts with authored crest polylines and a continuous indexed heightfield. Erosion, elevation, slope, and baked ridge shading drive the material. Near the lookout, grass and a small procedural observer establish scale. A sky shader, depth fog, and directional light establish dawn. ScrollTrigger measures the three service sections. The camera eases from a ground-level vista into the sky and then down to a separate ocean surface inside the same canvas.

The renderer preloads near the viewport, mounts on visibility, draws on demand, and stops drawing outside the viewport or when the tab is hidden. Small stages use a coarser terrain mesh. Device pixel ratio is capped at 1.4 and drops during motion. Reduced motion keeps the scene static. The compressed still is visible while the scene loads and after WebGL failure. The scene detaches listeners, kills its ScrollTrigger, and disposes terrain buffers when unmounted.

`apps/web/features/landing/environment/` owns landing-specific scene code. The shared WebGL boundary in `apps/web/three/` handles capability checks and errors. `chapters.tsx` owns the editorial sections and leaves room for a future academy module. The API remains independent.

## Asset provenance

| Asset                                             | Source and usage                                                                                                                                                                                                                                                    |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `apps/web/public/images/landing/first-light.webp` | Original image generated for this preview with the built-in ImageGen tool. Used while WebGL loads, as the failure fallback, and in the closing chapter. Encoded as WebP at 1440 pixels wide. No third-party source asset or attribution requirement was identified. |
| `apps/web/public/images/landing/field-notes.webp` | Original image generated for this preview with the built-in ImageGen tool. Used as an editorial illustration of journaling. Cropped to 900 × 1125 and encoded as WebP. No third-party source asset or attribution requirement was identified.                       |
| Cormorant Garamond and Inter                      | Existing self-hosted Fontsource packages, SIL Open Font License 1.1. License files ship with the packages.                                                                                                                                                          |
| Terrain, ocean, atmosphere, grasses, and observer | Original code-generated assets. The landscape is fictional and the observer depicts no identifiable person or official uniform.                                                                                                                                     |

The First Light prompt called for a wide contemporary-heritage documentary photograph of a lone observer in plain olive clothing on a Himalayan overlook above a glacial valley at dawn. The Field Notes prompt called for a portrait still life of an aspirant writing in a plain notebook beside a dawn-lit window. Both prompts excluded logos, emblems, weapons, and readable text.

The current terrain and observer are intentionally stylised. A photogrammetry or authored asset pipeline may be useful if the approved direction calls for more natural rock microdetail, vegetation, or figure silhouettes.
