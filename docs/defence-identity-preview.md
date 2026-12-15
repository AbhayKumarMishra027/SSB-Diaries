# Defence identity preview

Run `corepack pnpm --filter @ssb-diaries/web dev` and open `/preview/defence-identity`. The preview is development-only. `/preview/cinematic` remains the comparison route.

## Composition and implementation

The Army view uses an original sandstone academy gate, arcades, chhatri-inspired pavilions, ceremonial ranks, and a distant trainer flypast. The Air Force view uses a runway, hangar, and unmarked trainers. The Navy view uses a stone quay, observation tower, water shader, and an unmarked training vessel. These are fictional places and generic vehicles. There are no official crests, copied facilities, or identifying marks.

The feature owns three compositions under `apps/web/features/defence-identity/scene/`. One shared canvas switches between the environments. Cadet meshes are instanced. Directional shadows are used on land, with a smaller shadow map for mobile. The renderer preloads near the viewport, draws on demand, reduces pixel density during pointer movement, and suspends drawing when hidden. The DOM buttons and scene descriptions remain available with reduced motion or unavailable WebGL.

## References and assets

| Asset                                                                                | Source and licence                                                                                                                                                                                                                               |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Gatehouse, landscape silhouettes, ranks, aircraft, hangar, quay, vessel, and shaders | Authored in the feature's Three.js source for SSB Diaries.                                                                                                                                                                                       |
| `red-sandstone.webp`                                                                 | [Red Sandstone Wall](https://polyhaven.com/a/red_sandstone_wall) by Amal Kumar via Poly Haven, [CC0](https://polyhaven.com/license). One diffuse map was resized to 768 pixels wide and encoded as WebP. It is projected onto the academy walls. |
| `parade-ground.webp`, `training-airfield.webp`, `training-harbour.webp`              | Original raster fallbacks generated for this preview with the built-in ImageGen tool. No third-party photos were incorporated.                                                                                                                   |
| Cormorant Garamond and Inter                                                         | Existing Fontsource packages covered by the SIL Open Font License 1.1.                                                                                                                                                                           |

Public visual references were the ceremonial formations in the [National Defence Academy parade](https://nda.nic.in/docs/POP.pdf), the trainer flypast described in the [Air Force Academy graduation release](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2136314&lang=2&reg=3), and the passing-out ceremony at [Indian Naval Academy, Ezhimala](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2266384&lang=1&reg=1). Their media were used as reference and were not reproduced in the preview.

The ImageGen prompts requested a fictional sandstone academy at sunrise with a parade and distant trainers, a fictional runway and hangar with unmarked trainers, and a fictional harbour with an unmarked training vessel. All three called for restrained documentary lighting and excluded identifying text, weapons, and insignia.

## Asset assessment

Procedural geometry is suitable for reviewing composition and recognition across the three services. Cadet figures, window and stonework construction, hull and aircraft profiles, and motion on the water remain stylised. The main façade uses a licensed diffuse map. Architectural relief, material normals, and more detailed figures and vehicles would benefit from separately authored assets.

An original architectural model with simplified secondary geometry and baked textures could be exported as a material-preserving GLB through the [Blender glTF workflow](https://docs.blender.org/manual/en/latest/addons/import_export/scene_gltf2.html). A Blender executable was not found in the checked install locations. This preview does not contain Blender models or downloaded GLBs.
