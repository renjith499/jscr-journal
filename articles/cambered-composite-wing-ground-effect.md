---
title: "Cambered Composite Wing for Small UAVs in Ground Effect: A Differentiable Flow Solver Compared with ANSYS Fluent and CFX"
authors: ["Renjith R", "Anjal C P", "Mohammed Shamil"]
date: "2026-12-26"
category: "CFD"
journal: "JSCR"
openAccess: true
peerReviewed: false
abstract: "Small unmanned aerial vehicles often fly close to the ground, where the ground changes the lift, drag and structural load of the wing. This article corrects and extends an earlier design study of a carbon fibre composite NACA0012 wing in ground effect. The original loads, shear moduli and support condition are corrected, and a new two-dimensional flow solver is developed. The solver combines a finite volume method, the SST k-ω turbulence model, automatic differentiation and a coupled Newton solution, and it provides design gradients through an adjoint. At 0° and on identical meshes it agrees with ANSYS Fluent and ANSYS CFX within 0.001 in pressure coefficient and 1.6 to 3.1% in drag. A section with 4% camber is then studied at 4° angle of attack. The camber raises the section lift by about 80% and the lift/drag ratio from 33–35 to 56–59. On the 1 m wing, three-dimensional Fluent and CFX solutions show 86% more lift and approximately 25–27% higher lift/drag ratio (from the values in Table 9). When the cambered wing is held at mid-span, a 0.3 mm T800/914 0/90/0 skin deflects 0.79 mm, half as much as the laminate preferred in the original study, with 70% less skin mass."
keywords: ["Ground effect", "Cambered aerofoil", "Differentiable CFD", "SST k-ω", "ANSYS Fluent", "ANSYS CFX", "Carbon fibre composite", "Unmanned aerial vehicle"]
thumbnail: "https://raw.githubusercontent.com/renjith499/jscr-journal/main/public/images/cambered-wing-velocity-comparison.png"
doi: ""
pdf: "/pdfs/cambered-composite-wing-ground-effect.pdf"
research:
  contribution: "Extends the 2021 composite NACA0012 wing study with revised load and support assumptions, a differentiable CFD solver, camber modification, and numerical and structural comparisons."
  parents:
    - title: "Carbon fibre composite development for in-ground UAV’s with NACA0012 aerofoil wing"
      year: "2021"
      url: "https://doi.org/10.1016/j.matpr.2021.05.142"
      relation: "extends"
      note: "Original composite wing design and wind-tunnel data cited as reference 1 in the JSCR manuscript."
  ideas:
    - title: "Independent cambered-wing experiment"
      note: "Measure lift, drag and surface pressure at controlled ground clearance; compare with the numerical predictions."
    - title: "Finite-span and mesh sensitivity study"
      note: "Repeat the 3D calculations on systematically refined meshes and investigate model sensitivity."
    - title: "Composite structural extension"
      note: "Investigate buckling, gust loading and support-joint behaviour beyond the original static analysis."
  requestItems:
    - "Wing geometry and dimensions"
    - "Flow domain, boundary conditions and material assumptions"
    - "Mesh and ANSYS Fluent / CFX input files"
    - "Differentiable solver code, dependencies and benchmark cases"
    - "Composite model files, load mapping and result data"
  materialsNote: "The article describes the solver and numerical study. The actual reusable files have not yet been deposited with the journal; their availability, versions and sharing permissions must be confirmed with the authors."
---

*Publication note: This is the author-provided research manuscript. Independent peer review has not been documented. The complete manuscript, including its equations, results, limitations and 38 references, is available through the PDF download above. The online abstract uses the approximate 25–27% lift-to-drag improvement calculated from Table 9; the supplied PDF is unchanged.*

## Authors and affiliations

- **Renjith R** and **Anjal C P** — Desyngo CAE Solutions LLP.
- **Mohammed Shamil** — School of Engineering (SOE), Cochin University of Science and Technology (CUSAT), Kochi, Kerala, India.
- Corresponding author: researchrenji@gmail.com.

## Introduction

The article extends a 2021 study of a carbon fibre composite NACA0012 wing in ground effect. It re-examines the original aerodynamic loading, material properties and structural support, and investigates section camber as a means of improving aerodynamic performance.


[![Figure 1: The wing section above the ground, drawn at 4°. Solid: original NACA0012 section. Dashed: proposed section with 4% camber.](https://raw.githubusercontent.com/renjith499/jscr-journal/main/public/images/cambered-wing-ground-effect/figure-01.png)](https://raw.githubusercontent.com/renjith499/jscr-journal/main/public/images/cambered-wing-ground-effect/figure-01.png)

*Figure 1: The wing section above the ground, drawn at 4°. Solid: original NACA0012 section. Dashed: proposed section with 4% camber.*

## Methodology

The study considers a wing of 150 mm chord and 1000 mm span. The reference clearance is 0.35 chords and the fitted airflow speed is 32 m/s. The original tunnel pressure readings are reinterpreted using a fitted reference offset. The new two-dimensional finite-volume solver uses the SST k-ω turbulence model, automatic differentiation with JAX, a coupled Newton solution and a discrete adjoint. Its computed aerodynamic quantities are compared with ANSYS Fluent and ANSYS CFX. Three-dimensional commercial solver results provide pressure loads for a composite structural model.


[![Figure 2: Support condition. (a) Original study: the shaded nose region is fixed. (b) Present study: only the mid-span section is fixed; the dashed line shows the bending that the original support prevents (not to scale).](https://raw.githubusercontent.com/renjith499/jscr-journal/main/public/images/cambered-wing-ground-effect/figure-02.png)](https://raw.githubusercontent.com/renjith499/jscr-journal/main/public/images/cambered-wing-ground-effect/figure-02.png)

*Figure 2: Support condition. (a) Original study: the shaded nose region is fixed. (b) Present study: only the mid-span section is fixed; the dashed line shows the bending that the original support prevents (not to scale).*


[![Figure 3: Procedure of the original study [1] (top) and of the present study (bottom).](https://raw.githubusercontent.com/renjith499/jscr-journal/main/public/images/cambered-wing-ground-effect/figure-03.png)](https://raw.githubusercontent.com/renjith499/jscr-journal/main/public/images/cambered-wing-ground-effect/figure-03.png)

*Figure 3: Procedure of the original study [1] (top) and of the present study (bottom).*


[![Figure 4: Flow domain and boundary conditions, to scale in chords.](https://raw.githubusercontent.com/renjith499/jscr-journal/main/public/images/cambered-wing-ground-effect/figure-04.png)](https://raw.githubusercontent.com/renjith499/jscr-journal/main/public/images/cambered-wing-ground-effect/figure-04.png)

*Figure 4: Flow domain and boundary conditions, to scale in chords.*


[![Figure 5: Section mesh for the wing with 4% camber at 4° (13,392 cells).](https://raw.githubusercontent.com/renjith499/jscr-journal/main/public/images/cambered-wing-ground-effect/figure-05.png)](https://raw.githubusercontent.com/renjith499/jscr-journal/main/public/images/cambered-wing-ground-effect/figure-05.png)

*Figure 5: Section mesh for the wing with 4% camber at 4° (13,392 cells).*


[![Figure 6: Structure of the new solver.](https://raw.githubusercontent.com/renjith499/jscr-journal/main/public/images/cambered-wing-ground-effect/figure-06.png)](https://raw.githubusercontent.com/renjith499/jscr-journal/main/public/images/cambered-wing-ground-effect/figure-06.png)

*Figure 6: Structure of the new solver.*

## Results and discussion

The manuscript reports the following computational results for the reference and cambered sections at 4° angle of attack and a ground clearance of 0.35 chords:

| Section | Solver | Lift coefficient | Drag coefficient | Lift/drag |
| --- | --- | ---: | ---: | ---: |
| NACA0012 | New solver | 0.472 | 0.01350 | 35 |
| NACA0012 | Fluent | 0.467 | 0.01420 | 33 |
| NACA0012 | CFX | 0.471 | 0.01394 | 34 |
| 4% camber | New solver | 0.848 | 0.01428 | 59 |
| 4% camber | Fluent | 0.837 | 0.01504 | 56 |
| 4% camber | CFX | 0.848 | 0.01498 | 57 |

For the finite-span wing, the reported Fluent and CFX results indicate approximately 86% higher lift and 25–27% higher lift-to-drag ratio. The structural model reports 0.79 mm maximum deflection and 147 g skin mass for the full wing with the 0.3 mm T800/914 0/90/0 laminate, compared with 1.53 mm and 491 g for the originally preferred M46 laminate.

### Aerodynamic and solver comparison


[![Figure 7: (a) Convergence of the new solver on three meshes, each started from the coarser result. (b) Drag coefficient against mesh size for the three solvers. The drag axis does not start at zero.](https://raw.githubusercontent.com/renjith499/jscr-journal/main/public/images/cambered-wing-ground-effect/figure-07.png)](https://raw.githubusercontent.com/renjith499/jscr-journal/main/public/images/cambered-wing-ground-effect/figure-07.png)

*Figure 7: (a) Convergence of the new solver on three meshes, each started from the coarser result. (b) Drag coefficient against mesh size for the three solvers. The drag axis does not start at zero.*


[![Figure 8: NACA0012 at 0° on the finest mesh. (a), (b) Surface pressure from the three solvers and the corrected tunnel data. (c) Skin friction on the upper surface from the new solver and Fluent.](https://raw.githubusercontent.com/renjith499/jscr-journal/main/public/images/cambered-wing-ground-effect/figure-08.png)](https://raw.githubusercontent.com/renjith499/jscr-journal/main/public/images/cambered-wing-ground-effect/figure-08.png)

*Figure 8: NACA0012 at 0° on the finest mesh. (a), (b) Surface pressure from the three solvers and the corrected tunnel data. (c) Skin friction on the upper surface from the new solver and Fluent.*


[![Figure 9: Lift/drag of the section when one parameter is changed from the reference (new solver).](https://raw.githubusercontent.com/renjith499/jscr-journal/main/public/images/cambered-wing-ground-effect/figure-09.png)](https://raw.githubusercontent.com/renjith499/jscr-journal/main/public/images/cambered-wing-ground-effect/figure-09.png)

*Figure 9: Lift/drag of the section when one parameter is changed from the reference (new solver).*


[![Figure 10: Air speed around the two sections at 4°, computed with the new solver.](https://raw.githubusercontent.com/renjith499/jscr-journal/main/public/images/cambered-wing-ground-effect/figure-10.png)](https://raw.githubusercontent.com/renjith499/jscr-journal/main/public/images/cambered-wing-ground-effect/figure-10.png)

*Figure 10: Air speed around the two sections at 4°, computed with the new solver.*


[![Figure 11: Effect of angle of attack (a, b) and of ground height (c) on the two sections, computed with the new solver. In panel (c), h is measured at the quarter chord.](https://raw.githubusercontent.com/renjith499/jscr-journal/main/public/images/cambered-wing-ground-effect/figure-11.png)](https://raw.githubusercontent.com/renjith499/jscr-journal/main/public/images/cambered-wing-ground-effect/figure-11.png)

*Figure 11: Effect of angle of attack (a, b) and of ground height (c) on the two sections, computed with the new solver. In panel (c), h is measured at the quarter chord.*


[![Figure 12: Surface pressure at 4° for the cambered section (three solvers) and the NACA0012.](https://raw.githubusercontent.com/renjith499/jscr-journal/main/public/images/cambered-wing-ground-effect/figure-12.png)](https://raw.githubusercontent.com/renjith499/jscr-journal/main/public/images/cambered-wing-ground-effect/figure-12.png)

*Figure 12: Surface pressure at 4° for the cambered section (three solvers) and the NACA0012.*

### Laminate deflection and mass


[![Figure 13: Maximum deflection against skin mass for the cambered wing at 4°. Ply angles are measured from the span direction. The deflection scale is logarithmic.](https://raw.githubusercontent.com/renjith499/jscr-journal/main/public/images/cambered-wing-ground-effect/figure-13.png)](https://raw.githubusercontent.com/renjith499/jscr-journal/main/public/images/cambered-wing-ground-effect/figure-13.png)

*Figure 13: Maximum deflection against skin mass for the cambered wing at 4°. Ply angles are measured from the span direction. The deflection scale is logarithmic.*


### Finite-span aerodynamic results

[![Figure 14: Lift along the half wing at 4° from Fluent, CFX and lifting-line theory with a ground image.](https://raw.githubusercontent.com/renjith499/jscr-journal/main/public/images/cambered-wing-ground-effect/figure-14.png)](https://raw.githubusercontent.com/renjith499/jscr-journal/main/public/images/cambered-wing-ground-effect/figure-14.png)

*Figure 14: Lift along the half wing at 4° from Fluent, CFX and lifting-line theory with a ground image.*


[![Figure 15: Pressure coefficient on the upper surface of the half wing at 4° (Fluent). Air flows from the top edge to the bottom edge of each panel.](https://raw.githubusercontent.com/renjith499/jscr-journal/main/public/images/cambered-wing-ground-effect/figure-15.png)](https://raw.githubusercontent.com/renjith499/jscr-journal/main/public/images/cambered-wing-ground-effect/figure-15.png)

*Figure 15: Pressure coefficient on the upper surface of the half wing at 4° (Fluent). Air flows from the top edge to the bottom edge of each panel.*


### Support condition and structural response

[![Figure 16: Maximum deformation of two laminates at 0° with the tunnel loads and a 1 m cantilever span.](https://raw.githubusercontent.com/renjith499/jscr-journal/main/public/images/cambered-wing-ground-effect/figure-16.png)](https://raw.githubusercontent.com/renjith499/jscr-journal/main/public/images/cambered-wing-ground-effect/figure-16.png)

*Figure 16: Maximum deformation of two laminates at 0° with the tunnel loads and a 1 m cantilever span.*


## Limitations

The authors identify limitations including a steady fully turbulent flow assumption, absence of new wind tunnel experiments for the cambered design, use of one three-dimensional mesh for that design, assumed composite strengths and material properties, and exclusion of skin buckling, gust, manoeuvre, impact and support-joint checks. The proposed laminate is a preliminary design choice, not a qualified final aircraft structure.

The corrected tunnel pressure comparison uses fitted reference quantities; the reported agreement between solvers is numerical cross-checking, not independent experimental validation of the cambered wing.

## Acknowledgment and AI disclosure

The authors acknowledge the wind tunnel data of the original study. As stated in the supplied manuscript, an AI assistant (Claude, Anthropic) was used to write the solver code, run the simulations and draft the text. The authors are responsible for the content.

## Competing interests

Renjith R and Anjal C P are affiliated with Desyngo CAE Solutions LLP, which is associated with the publication of this journal, as disclosed in the manuscript.

## References

The complete 38-item reference list is included on pages 11–12 of the [full manuscript](/pdfs/cambered-composite-wing-ground-effect.pdf).

Principal earlier study: A. Saludheen et al., "Carbon fibre composite development for in-ground UAV’s with NACA0012 aerofoil wing," *Materials Today: Proceedings*, 47, 6839–6848 (2021). [DOI: 10.1016/j.matpr.2021.05.142](https://doi.org/10.1016/j.matpr.2021.05.142).
