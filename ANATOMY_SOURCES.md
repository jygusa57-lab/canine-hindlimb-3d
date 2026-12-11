# Anatomy references and validation — v2
## Scope
Left canine pelvic limb; an original procedural teaching model, not a segmented specimen. The references support the identity, relative anatomical location and function of the structures. The authored coordinates, mesh profiles, tendon routing and motion are approximate and have not been registered to CT/MRI or validated against cadaver measurements. No external mesh, photograph or illustration was copied. Not for diagnosis or surgical planning.

## Changes (55 → 94 selectable structures)
| Area | Before | After |
|---|---:|---:|
| Bones | 13 | 18 |
| Muscles | 24 | 31 |
| Ligaments | 5 | 13 |
| Nerves | 6 | 12 |
| Vessels | 5 | 10 |
| Menisci | 0 | 2 |
| Separate tendons | 0 | 6 |
| Other soft tissue | 2 | 2 |

- Replace the single distal tarsal block with central and I–IV bones; add popliteal sesamoid.
- Add separate vastus intermedius, deep hip rotators and small lateral crural muscles; split the deep digital flexor into medial and lateral parts.
- Add C-shaped meniscal proxies, femoral head and transverse acetabular ligaments, lateral meniscofemoral ligament.
- Add separate common deep digital flexor tendon and four digital slips; model the common calcanean fascial contribution as a shared proxy, not three individually reconstructed slips.
- Add fibular divisions, plantar and gluteal nerves, plus popliteal, tibial, dorsal pedal and deep femoral arteries. Correct femoral-to-popliteal naming and principal pedal supply.
- Add selectable meniscus/tendon layers and source links on the information cards for 59 structures.

## Sources and supported claims
All links accessed 2026-12-11. Paraphrased anatomical facts, no reproduction of figures.
- [University of Minnesota Lab 5](https://vanat.ahc.umn.edu/carnLabs/Lab05/Lab05.html): thigh and rump muscle identities.
- [Lab 6](https://vanat.ahc.umn.edu/carnLabs/Lab06/Lab06.html): deep hip rotators, small lateral crural muscles.
- [Lab 7](https://vanat.ahc.umn.edu/carnLabs/Lab07/Lab07.html): hip/stifle ligaments, menisci, deep flexor heads, popliteal sesamoid, common calcanean tendon contributions; soleus absent in dog.
- [Lab 20](https://vanat.ahc.umn.edu/carnLabs/Lab20/Lab20.html) and [artery dissection](https://vanat.ahc.umn.edu/carnLabs/Lab20/Img20-11.html): femoral, popliteal and tibial arteries.
- [Lab 21](https://vanat.ahc.umn.edu/carnLabs/Lab21/Lab21.html): sciatic, fibular, plantar distribution, gluteal nerves, pedal artery.
- [Sheridan canine skeletal anatomy](https://ltsa.sheridancollege.ca/apps/vettech/) and [Canine Anatomy](https://veteriankey.com/canine-anatomy/): osseous landmarks and tarsal composition.
- [Canine quadriceps anatomical study](https://www.scielo.br/j/cr/a/YKYkVLh3kfwPsrcNvTSZhZK/?lang=en): four distinct bellies.
- [Comparative meniscus review](https://pmc.ncbi.nlm.nih.gov/articles/PMC5911564/) and [IVIS stifle injuries](https://www.ivis.org/library/mechanisms-of-disease-small-animal-surgery-3rd-ed/cranial-cruciate-ligament-and-meniscal-injuries-dogs): meniscal shape, attachment and role.
- [Canine rigid-body musculoskeletal gait model](https://pmc.ncbi.nlm.nih.gov/articles/PMC7079575/): reference for future measured joint centers and attachments; not the source of this project's current coordinates.

## Validation
- JavaScript compilation of the inline script passed.
- Executed the structure-data declarations independently: 94 unique IDs; 41 new IDs have references; no orphan references or missing source keys.
- Checked dynamic path segment names, finite coordinates, positive radii and four-element muscle action arrays.
- Browser/WebGL smoke and selected interaction regression tests passed (see below). Anatomical registration and clinical expert review have not been performed. Do not equate data validation with anatomical accuracy.

## Remaining work
Validate C-shaped meniscal position in neutral and flexion (currently fixed to tibia); improve patellar tracking and refine the newly added meniscotibial attachment geometry. Refine tarsal articular surfaces and individual digits, independent gastrocnemius/fascial slips and deep hip muscles. Obtain appropriately licensed segmented canine meshes, align to a consistent left-limb coordinate frame, retain provenance and distinguish measured from schematic geometry. Verify pose trajectories and test each tool in browser before merge.

## Second-pass literature review
Rechecked UMN Labs 5–7, 20–21, the quadriceps cadaver study and IVIS stifle anatomy. Added four meniscotibial ligaments and the intermeniscal ligament; aligned the schematic meniscofemoral origin with the lateral caudal horn. All 94 IDs are unique; 59 structures have source mappings. This is AI-assisted literature cross-checking, not independent veterinarian/anatomist sign-off. Browser regression workflow is included; consult its actual run conclusion. The initial Ubuntu 26.04 runner failed to install Chromium; pinned Ubuntu 24.04 for compatibility.

## Confirmed Chromium smoke test (2026-12-11)
[Successful GitHub Actions run](https://github.com/jygusa57-lab/canine-hindlimb-3d/actions/runs/48730402845), code identical to merged index.html (blob 9efae83bb6fbb43946a7cec243821053ece4448f). Chromium rendered 94 structures, 205 draw calls, 149,980 triangles, finite geometry. Tests passed for structure selection, source links, isolation, cut/reflect/restore, pose slider, section and reset; no page errors. [Screenshot artifact](https://github.com/jygusa57-lab/canine-hindlimb-3d/actions/runs/48730402845/artifacts/16494641168) contains lateral, meniscus and section screenshots. Automated checks are not visual inspection or independent expert review.
