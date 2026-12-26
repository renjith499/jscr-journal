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
thumbnail: "/images/cambered-wing-velocity-comparison.png"
doi: ""
pdf: "/pdfs/cambered-composite-wing-ground-effect.pdf"
---

*Publication note: This is the author-provided research manuscript. Independent peer review has not been documented. The complete manuscript, including its equations, results, limitations and 38 references, is available through the PDF download above. The online abstract uses the approximate 25–27% lift-to-drag improvement calculated from Table 9; the supplied PDF is unchanged.*

## Authors and affiliations

- **Renjith R** and **Anjal C P** — Desyngo CAE Solutions LLP.
- **Mohammed Shamil** — School of Engineering (SOE), Cochin University of Science and Technology (CUSAT), Kochi, Kerala, India.
- Corresponding author: researchrenji@gmail.com.

## Introduction

The article extends a 2021 study of a carbon fibre composite NACA0012 wing in ground effect. It re-examines the original aerodynamic loading, material properties and structural support, and investigates section camber as a means of improving aerodynamic performance.

## Methodology

The study considers a wing of 150 mm chord and 1000 mm span. The reference clearance is 0.35 chords and the fitted airflow speed is 32 m/s. The original tunnel pressure readings are reinterpreted using a fitted reference offset. The new two-dimensional finite-volume solver uses the SST k-ω turbulence model, automatic differentiation with JAX, a coupled Newton solution and a discrete adjoint. Its computed aerodynamic quantities are compared with ANSYS Fluent and ANSYS CFX. Three-dimensional commercial solver results provide pressure loads for a composite structural model.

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

The thumbnail is Figure 10 from the supplied manuscript: air speed around both sections at 4°, computed using the new solver.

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
