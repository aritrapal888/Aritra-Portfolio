# 3D Car Showroom — Model Attribution & Licence Record

Every entry below records the inspected metadata of the five local `.glb` assets in `public/models/cars/`.
Four models contain embedded glTF `asset.extras` creator, source URL, and CC-BY-4.0 licence fields; the 1940s Convertible Coupe file does not contain embedded creator or licence metadata and is marked unverified accordingly.

---

## 1. 1940s Convertible Coupe
- **Local file:** `public/models/cars/1940s-convertible-coupe.glb` (`2,020,572` bytes)
- **Category:** Vintage Classic
- **Original model creator:** Unverified *(no author metadata embedded in GLB `asset.extras`)*
- **Original source URL:** Unverified *(no source URL embedded in GLB `asset.extras`)*
- **Actual licence:** Unverified *(no licence metadata embedded in GLB)*
- **Required attribution wording:** Pending verification of original creator and licence.
- **Modified or converted:** Generated/exported via `pygltflib@v1.16.5` (no modifications made inside this repository).

## 2. Rolls-Royce Boat Tail
- **Local file:** `public/models/cars/rolls_royce_boat_tail.glb` (`17,551,504` bytes)
- **Category:** Ultra Luxury
- **Original model creator:** Nieve5677 (`https://sketchfab.com/niev`)
- **Original source URL:** https://sketchfab.com/3d-models/rolls-royce-boat-tail-2669012592344adf8aa5e4e57b6d490c
- **Actual licence:** CC-BY-4.0 (`http://creativecommons.org/licenses/by/4.0/`)
- **Required attribution wording:** *"Rolls Royce Boat Tail" (https://sketchfab.com/3d-models/rolls-royce-boat-tail-2669012592344adf8aa5e4e57b6d490c) by Nieve5677 (https://sketchfab.com/niev) licensed under CC-BY-4.0 (http://creativecommons.org/licenses/by/4.0/).*
- **Modified or converted:** Original Sketchfab GLB (`Sketchfab-17.17.0`); no geometry edits inside this repository (runtime uniform scaling & placement only).
- **Known Model Limitations & Texture Status:** Inspection of the original GLB binary confirms it contains **0 embedded textures and 0 images**. All 10 sub-meshes share a single monochrome grey material (`wire_000000000`, base color `[0.588, 0.588, 0.588]`). The uniform light-grey appearance is an inherent characteristic of the original 3D asset as published by its author, not a missing texture asset, network failure, or shader error. To maintain absolute authenticity without fabricating synthetic materials or unverified textures, the model is presented with its original material properties, enhanced only by the showroom's three-point physical lighting, ambient occlusion, and directional shadows to define body contour lines.

## 3. BMW M4 G82
- **Local file:** `public/models/cars/bmw_m4_g82.glb` (`5,149,976` bytes)
- **Category:** Modern Performance
- **Original model creator:** Rosemary (`https://sketchfab.com/rosemarinch`)
- **Original source URL:** https://sketchfab.com/3d-models/bmw-m4-g82-5a9007d569a846548dbf352877550c4e
- **Actual licence:** CC-BY-4.0 (`http://creativecommons.org/licenses/by/4.0/`)
- **Required attribution wording:** *"BMW M4 G82" (https://sketchfab.com/3d-models/bmw-m4-g82-5a9007d569a846548dbf352877550c4e) by Rosemary (https://sketchfab.com/rosemarinch) licensed under CC-BY-4.0 (http://creativecommons.org/licenses/by/4.0/).*
- **Modified or converted:** Original Sketchfab GLB (`Sketchfab-16.64.0`); no geometry/material edits inside this repository (runtime uniform scaling & placement only).

## 4. Pagani Huayra R
- **Local file:** `public/models/cars/pagani_huayra_r.glb` (`13,934,748` bytes)
- **Category:** Exotic Hypercar
- **Original model creator:** kevin (ケビン) (`https://sketchfab.com/sohyalebret`)
- **Original source URL:** https://sketchfab.com/3d-models/pagani-huayra-r-1dd0905daca245cb865a9e5affd61e4b
- **Actual licence:** CC-BY-4.0 (`http://creativecommons.org/licenses/by/4.0/`)
- **Required attribution wording:** *"Pagani Huayra R" (https://sketchfab.com/3d-models/pagani-huayra-r-1dd0905daca245cb865a9e5affd61e4b) by kevin (ケビン) (https://sketchfab.com/sohyalebret) licensed under CC-BY-4.0 (http://creativecommons.org/licenses/by/4.0/).*
- **Modified or converted:** Original Sketchfab GLB (`Sketchfab-15.70.0`); no geometry/material edits inside this repository (runtime uniform scaling & placement only).

## 5. Ferrari Roma
- **Local file:** `public/models/cars/2020_ferrari_roma.glb` (`16,257,384` bytes)
- **Category:** Grand Tourer
- **Original model creator:** Ddiaz Design (`https://sketchfab.com/ddiaz-design`)
- **Original source URL:** https://sketchfab.com/3d-models/2020-ferrari-roma-cbc0c13c0fb54fc8bbfa79a9ff99e3aa
- **Actual licence:** CC-BY-4.0 (`http://creativecommons.org/licenses/by/4.0/`)
- **Required attribution wording:** *"2020 Ferrari Roma" (https://sketchfab.com/3d-models/2020-ferrari-roma-cbc0c13c0fb54fc8bbfa79a9ff99e3aa) by Ddiaz Design (https://sketchfab.com/ddiaz-design) licensed under CC-BY-4.0 (http://creativecommons.org/licenses/by/4.0/).*
- **Modified or converted:** Original Sketchfab GLB (`Sketchfab-16.45.0`); no geometry/material edits inside this repository (runtime uniform scaling & placement only).
