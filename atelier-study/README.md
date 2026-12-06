# AGDP ADN-4 — public Atelier

Study 08 promoted to the canonical `/atelier.html` route. The old experimental page and duplicate directory have been removed from the current tree; the experimental history remains in Git. Original site design, commissions and supplier quote integration are retained. New geometries must pass the existing audit before quoting. The quote button subsequently opens a studio-review email with model ID and configuration; automated production is gated off until the studio approves physical validation. No supplier order was submitted by the migration. Prior study notes below describe historical states, not the current public route.

# AGDP ADN-4 — Material Architectonics

Experimental public copy. Production files remain untouched; no quote, order or upload handler. Not fabrication-approved.

- Tectonic: regional compression/expansion, stepped profiles, integrated local mass and small interstices.
- Laminar: longitudinal bifurcation, lens-shaped windows, convergence, section memory.
- Reticular: framed rectangular, lens and triangular apertures, transverse connections, optional bilateral reflection.
- Direct parametric closed-surface construction for ring, bangle, cuff bracelet, ear cuff; existing compact face/fastener builders remain, with shared grammar weights, family choice and bounded contour changes. Full spatial reticulation for compact pieces remains future work.
- Existing Manifold and audit gates retained. The raw mesh audit checks finite coordinates, oriented edges, connected components, degeneracy and positive volume, not actual casting or full thickness/self-intersection certification.
- 360 raw mesh cases passed: 30 deterministic seeds x 3 modes x 4 annular types. No browser/WASM or fabrication test performed in this run.
- Source snapshot: 91bc2b40cda0e25b2432f14c0eb26add723eb8ec.

## Study 02 — asymmetry, axial movement, aperture resolution

- Free compositions favored; variable event positions, strength, width and polarity. Reticular openings vary independently unless bilateral symmetry is selected by the seed.
- Axial centerline offset up to 0.29 × nominal width in each direction (before typology and seed factors), radial-to-axial shear, local width expansion and edge flare; open ends are protected.
- Replaced binary grid apertures with conforming parametric boundaries, adaptive cosine sampling and finite tip caps; no staircase cell deletion. Narrow sections can omit apertures to retain material.
- Compact faces: bounded axial warp increased; their existing aperture construction is unchanged.
- 360 raw mesh topology tests passed (30 seeds × 3 modes × 4 annular typologies, varied widths/diameters). Browser, Manifold/WASM, self-intersection, actual thickness and fabrication remain unverified.

## Study 03 — expression and freedom

- Independent deterministic continuous expression and compositional freedom, blended construction affinities instead of fixed family templates. Low expression can produce a continuous unperforated band. High expression increases integrated section and axial changes.
- Annular apertures use a continuous curved profile with independent taper and drift, physical length/width proportions, local activity, conservative edge reserves, and adaptive sampling. No triangular/diamond template in this constructor.
- Compact face builders retain their construction methods; family selection now admits all five families, expression scales surface weights, and axial deformation increases with expression. Their aperture geometry is not fully replaced.
- 360 raw annular topology tests passed; reproducible with `node atelier-study/test-study03.cjs`. No browser/WASM, self-intersection or fabrication certification.

## Study 04 — shared material surface across all typologies

- Annular and compact geometry now use the exact same seeded event fields, expression/freedom continuum, continuous aperture planner, conforming mesh and edge construction. Annular coordinates are retained; compact coordinates map the material strip into a varying polar surface, with an optional central opening or a shared-vertex central closure, independent contour and differential thickness/axial deformation.
- Pendant, brooch, cufflink and earring bodies bypass the old plate/dome/vessel/hoop family picker. No legacy additive hypertrophy or cufflink front spoke on study bodies. Existing suspension bail, rear harness, fixed cufflink post, brooch clip and earring hook builders remain; their actual boolean contact gates remain active.
- 360 raw mesh topology tests passed across eight typologies, 45 cases each; deterministic regeneration checks also passed. Run `node atelier-study/test-study04.cjs`. Tests cover bodies only for compact types; no browser/WASM or joined finding validation performed. Actual thickness, self-intersection, ergonomic fit and casting remain unverified.

## Study 05 — longitudinal bodies and direct functional roots

- Longitudinal material surfaces use the same conforming cut planner and expression fields as the rings, with variable taper, width, curvature, axial deformation and a non-radial coordinate map. Pendant selects this domain most of the time; brooch and cufflink use it with a protected local root region. Brooch no longer stretches every surface to a fixed rectangle.
- Brooch and cufflink study paths omit the radial harness; the rear surface has an integrated local thickening and reserved aperture-free root. The existing cantilever or fixed post joins that region directly, with actual Boolean overlap and connectivity gates retained. No legacy radial harness fallback on study paths.
- 360 raw body mesh tests passed, including 90 finite mount locations; 41/45 pendants used the longitudinal domain. Run `node atelier-study/test-study05.cjs`. The new functional unions, actual mount overlap, clearance, browser and fabrication remain untested in this run.

## Study 06 — open earring trajectories and anatomical cuff axis

- Earrings bypass the polar face entirely: all use an open longitudinal ribbon with either a folded-strip or crescent trajectory. The same expression field and organic cuts remain; a stabilized local upper section reserves material for the existing sagittal hook. The rendered pair retains X spacing with a three-quarter camera instead of rotating 90 degrees. Hook union and overlap validation gates retained.
- Open wrist cuff ellipse corrected from X×1.20/Y×0.85 to X×0.85/Y×1.20, with gap on +X (short axis). The ear cuff is not changed. Correction is in the actual mesh, not just the viewport.
- Experimental status label no longer claims production readiness.
- 360 raw body tests passed: 45 cuff coordinate comparisons, 45 finite earring mount locations, 270 unchanged body comparisons for the other six types. Run `node atelier-study/test-study06.cjs` with optional Study 05 source path for regression comparisons. The assembled hook, browser rendering, self-intersections and fabrication remain unverified.

## Study 07 — volumetric bodies and anatomical pairing

- Compact longitudinal bodies now use a rotating cross-sectional frame, locally rounded mass, asymmetric shoulder and differential depth. Expression controls bulk and torsion; functional root and vertical suspension neighborhoods damp rotation. Polar pendant bodies gain variable depth as well. No additive balls or radial harness. Annular geometry is unchanged.
- The assembled earring unit is reflected across X=0 instead of rotating the second copy around Y. Y and Z are identical at corresponding vertices; winding reverses on the reflected unit. The pair is centered with at least 6 mm bounding-box separation. Frontal presentation preserves the shared face orientation.
- 360 raw bodies audited; 45 mirrored body pairs passed winding, equal signed volume and spacing tests; 180 annular body meshes matched Study 06 exactly. Run `node atelier-study/test-study07.cjs` with optional Study 06 source. Full hook and other fitting unions, real wear, self-intersections, browser appearance and casting are not validated here. Body mass excludes fittings.

## Study 08 — mirrored cufflink pairs

- Reflect the validated complete cufflink unit in X (including the curved stud and offset rear terminal), preserve Y/Z and reverse the reflected triangle winding. Reuse the Study 07 anatomical pairing function. Reconstruct the two-component Manifold from the paired mesh and retain the existing final topology and weight gates. No change to the underlying body or fitting geometry.
- Preserve the generated 12 mm minimum separation and common front orientation in the viewport; remove the old presentation-only 15% spacing reduction.
- 45 cufflink body pairs, 45 earring body pairs and 12 asymmetric rear-tip fixtures passed reflection, winding, signed-volume and gap checks. Run `node atelier-study/test-study08.cjs`. This tests raw meshes and code routing, not the full assembled WASM/Manifold round trip, browser rendering or physical wear.

Public migration checks: 360 raw body meshes passed (45 per type); Study 08 pair checks passed. Static script/loader and quote-review gate checks passed. No full browser/Manifold-WASM execution, provider quote, physical fabrication, or order submission performed during migration.
