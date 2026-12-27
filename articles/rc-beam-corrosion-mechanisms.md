---
title: "Which Corrosion Mechanism Governs the Strength of Reinforced Concrete Beams? Factorial Finite Element Attribution from Short to Slender Beams"
authors: ["Nikhil Mohanan", "Emymol R Kunnummel", "Binu P"]
date: "2026-12-27"
category: "FEA"
journal: "JSCR"
openAccess: true
peerReviewed: false
abstract: "Corrosion weakens reinforced concrete beams through several mechanisms at once, and their individual contributions are hard to separate. This study divides the loss of strength between uniform bar loss, pitting, bond loss, cover cracking, and stirrup loss. A nonlinear finite element model was checked against 35 published tests; for 16 intact or slowly corroded beams, the mean ratio of computed to tested strength is 0.99 with a coefficient of variation of 0.12. All 32 combinations of the mechanisms were then analyzed for shear span-to-depth ratios of 1.5 to 5.0 and mass losses of 5, 10, and 20%. Shapley values divided the loss independently of the order in which mechanisms are added. Pitting governs slender beams and causes 65 to 74% of their loss at 10 and 20% mass loss. In the short beam, bond loss has the largest share at 10%, and bond loss and pitting have similar, strongly overlapping shares at 20%. Repeating the analyses for ratios up to 3.5 with other model set-ups confirmed these rankings, but not the size of the total loss in the short beam. At a ratio of 2.5 and 10% mass loss, no mechanism clearly governs. Inspection should focus on local section loss in slender beams and also on anchorage zones in short beams."
keywords: ["Corrosion", "Reinforced concrete beams", "Bond deterioration", "Pitting", "Shear span-to-depth ratio", "Finite element analysis", "Shapley value"]
thumbnail: "/images/rc-beam-corrosion-mechanisms-revised/figure-05.png"
doi: ""
pdf: "/pdfs/rc-beam-corrosion-mechanisms-revised.pdf"
research: {"contribution": "Builds on an M.Tech project at SNGCE and existing corrosion-beam research. The authors report a five-mechanism nonlinear finite element factorial study and order-independent attribution of calculated strength loss using Shapley values.", "parents": [{"title": "Finite element analysis of reinforced concrete beams with corrosion subjected to shear", "year": "2011", "url": "https://doi.org/10.1155/2011/706803", "relation": "builds_on", "note": "Reference 17: prior FE work isolating individual and combined damage effects in shear-dominated beams."}, {"title": "Strength of corroded RC beams with bond deterioration", "year": "2019", "url": "https://doi.org/10.1061/(ASCE)ST.1943-541X.0002358", "relation": "builds_on", "note": "Reference 19: prior work considering bond deterioration in corroded RC beams with different shear span-to-depth ratios."}, {"title": "Finite element investigation of the shear performance of corroded RC deep beams without shear reinforcement", "year": "2021", "url": "https://doi.org/10.1016/j.cscm.2021.e00757", "relation": "builds_on", "note": "Reference 18: prior study of corrosion, bond behaviour and anchorage in deep beams."}, {"title": "Monotonic Flexural Testing of Corroded Reinforced Concrete Beams Database", "year": "2023", "url": "https://doi.org/10.5281/zenodo.8062007", "relation": "builds_on", "note": "Reference 30: source of the 35 beam tests selected for numerical validation. This is a public dataset, not a JSCR article."}], "ideas": [{"title": "Independent experimental replication at short shear spans", "note": "Investigate bond loss, anchorage, and pitting in corroded beams at a/d = 1.5; compare independently measured strengths and failure modes."}, {"title": "Three-dimensional model with random corrosion pits", "note": "Examine pit location, section loss, explicit cover cracking, and nonuniform stirrup deterioration beyond the plane-stress assumptions."}, {"title": "Benchmark the mechanism attribution", "note": "Reproduce the factorial cases using independent implementations and multiple mesh, solver and material settings."}], "requestItems": ["Original M.Tech study and selected validation specimen IDs", "Finite element model generator and input files", "Geometry, steel, concrete and bond constitutive data", "Mesh, boundary conditions and explicit solver settings", "Factorial output curves, energy and convergence records", "Analysis scripts and Shapley calculations"], "materialsNote": "The manuscript states that model generator, input files, computed curves and analysis scripts are available from the authors on reasonable request. The validation dataset is publicly available (Zenodo, DOI 10.5281/zenodo.8062007; CC BY 4.0). JSCR has not verified or received the underlying model files in this submission; availability and permission must be confirmed."}
---

*Publication note: Revised author-provided research manuscript, prepared for submission. Independent peer review has not been documented and a DOI has not been assigned. This online reading version summarizes the supplied manuscript and reproduces its figures, tables and reference list. Download the complete, unchanged PDF for the full technical derivations and results. The underlying simulation files have not been independently verified by JSCR.* 

## Authors and affiliations

- **Nikhil Mohanan** — RDDHI Technologies (corresponding author).
- **Emymol R Kunnummel** — M.Tech, Department of Civil Engineering, SNGCE.
- **Binu P** — Assistant Professor, Department of Civil Engineering, SNGCE.
- Corresponding author: [rddhitechnologies@gmail.com](mailto:rddhitechnologies@gmail.com).

## Introduction

Reinforcement corrosion can reduce the strength of an RC beam through uniform bar loss, localized pitting, loss of bond, cover cracking and stirrup loss. These mechanisms interact, so testing or changing one mechanism at a time may misstate its relative contribution. The manuscript proposes an order-independent attribution of the strength loss using a full factorial finite element study and Shapley values.

Previous work on individual and combined corrosion damage, deep beams and bond deterioration is discussed in references 17–19. The authors state that this work builds upon the second author's M.Tech project at SNGCE under the supervision of the third author. The study examines four shear span-to-depth ratios and three mass-loss levels, validates the model against published tests, and investigates the robustness of the rankings under alternative numerical settings.

## 1. Finite Element Model

### 1.1 Geometry, elements and solution

The authors modeled half of each beam in plane stress with FEA software, enforcing symmetry at mid-span. Concrete used four-node reduced-integration elements with combined hourglass control; reinforcing bars and stirrups used two-node truss elements. Stirrups and top bars were embedded, and tension bars were connected to concrete nodes using connector elements with a bond stress–slip law. The load and support acted through 20 mm steel plates.

Displacement-controlled analyses were reported using an explicit dynamic solver in double precision, with a 1 s loading duration and a mass scaling factor of 10. Peak load was obtained from the total-load history using the stated 13-point moving average of 400 output points.

[![Figure 1: Half model of the study beam (a/d = 2.5) and the five corrosion mechanisms.](/images/rc-beam-corrosion-mechanisms-revised/figure-01.png)](/images/rc-beam-corrosion-mechanisms-revised/figure-01.png)

*Figure 1: Half model of the study beam (a/d = 2.5) and the five corrosion mechanisms.*

[![Figure 2: Finite element model at a/d = 2.5: (a) concrete, plates, bars and stirrups; (b) mesh and boundary conditions. The mid-span section is held horizontally and the support plate vertically; the load plate moves down. Dots show bond connectors.](/images/rc-beam-corrosion-mechanisms-revised/figure-02.png)](/images/rc-beam-corrosion-mechanisms-revised/figure-02.png)

*Figure 2: Finite element model at a/d = 2.5: (a) concrete, plates, bars and stirrups; (b) mesh and boundary conditions. The mid-span section is held horizontally and the support plate vertically; the load plate moves down. Dots show bond connectors.*

### 1.2 Concrete

The concrete damaged plasticity model follows the [JSCR CDP Calculator](/tools/cdp-calculator), reproduced in Python by the authors. The manuscript reports matching 400 values of the calculator tables for both 34 and 50 MPa. For concrete cylinder strength $f_c$ in MPa, the constitutive inputs include:

$$
E_c=22000(f_c/10)^{0.3}\;\mathrm{MPa},\qquad f_t=0.3f_c^{2/3}\;\mathrm{MPa}
$$

$$
G_f=0.073(f_c/10)^{0.18}\;\mathrm{N/mm}
$$

The strain at peak stress is 0.0022 and the ultimate strain is 0.008. The baseline dilation angle, eccentricity, biaxial strength ratio, $K_c$ and viscosity are 36°, 0.1, 1.16, 0.6667 and $10^{-4}$, respectively. A sensitivity comparison uses the fib Model Code 2010 fracture energy.

### 1.3 Reinforcement

The steel stress–strain curves follow the [JSCR Steel Calculator](/tools/steel-calculator): true stress, plastic strain and power-law hardening. The authors added a post-ultimate reduction to 2% of ultimate strength as a rupture representation.

### 1.4 Corrosion mechanisms

The five separately activated damage mechanisms are:

| Symbol | Mechanism | Model representation |
| --- | --- | --- |
| A | Uniform bar loss | Reduced area and corrosion-dependent steel properties |
| P | Pitting | Local section loss of 2Q in the baseline, extending two diameters each side of mid-span |
| B | Bond loss | Reduced bond stress–slip and splitting strength |
| C | Cover cracking | Reduced concrete strength, tensile strength and fracture energy below the bar axis |
| S | Stirrup loss | Reduced stirrup area and strength |

Here $Q$ denotes the mass loss in percent. The paper uses the corrosion relationships of Imperatore et al. (reference 26), the bond model of Blomfors et al. (reference 28), and the cracked-cover reduction of Coronelli and Gambarova (reference 29). See the PDF for the full equations and their definitions.

## 2. Validation

The authors compare computed peak loads against 35 specimens from four published test programs, selected from the [Matthews et al. Zenodo database](https://doi.org/10.5281/zenodo.8062007). The primary set of 16 intact or slowly corroded specimens has mean computed-to-tested strength ratio 0.99 and coefficient of variation 0.12. The separate eight primary beams not used to choose hourglass control have a reported mean ratio of 1.00 and coefficient of variation of 0.12. The authors acknowledge that predictions are less reliable for very rapidly corroded beams and for the transition between shear and flexure.

[![Table 1: Ratio of computed to tested peak load across the validation groups.](/images/rc-beam-corrosion-mechanisms-revised/table-01.png)](/images/rc-beam-corrosion-mechanisms-revised/table-01.png)

*Table 1: Ratio of computed to tested peak load across the validation groups. (select the image to view it at full size).*

[![Figure 3: Validation: (a) computed and tested peak loads of 35 beams; (b) computed load-deflection curves of three beams of Rodriguez et al. [31].](/images/rc-beam-corrosion-mechanisms-revised/figure-03.png)](/images/rc-beam-corrosion-mechanisms-revised/figure-03.png)

*Figure 3: Validation: (a) computed and tested peak loads of 35 beams; (b) computed load-deflection curves of three beams of Rodriguez et al. [31].*

## 3. Study Design

### 3.1 Beam configuration and factorial

The cross section is 200 × 400 mm with an effective depth of 355 mm. The four shear span-to-depth ratios ($a/d$) are 1.5, 2.5, 3.5 and 5.0, with corrosion mass loss of 5%, 10% and 20%. The five mechanisms yield $2^5=32$ combinations at each level. Reusing the intact case at each span length gives 376 baseline factorial analyses. The manuscript reports more than 1,300 analyses overall, including variation and sensitivity cases.

[![Table 2: Study beam geometry, reinforcement, material properties and mesh size.](/images/rc-beam-corrosion-mechanisms-revised/table-02.png)](/images/rc-beam-corrosion-mechanisms-revised/table-02.png)

*Table 2: Study beam geometry, reinforcement, material properties and mesh size. (select the image to view it at full size).*

### 3.2 Attribution

The five mechanism contributions are calculated using a Shapley value. With $v(T)$ representing the peak load with damage set $T$ active, the loss contribution for mechanism $i$ is:

$$
\phi_i=\sum_{T\not\ni i}\frac{|T|!(4-|T|)!}{5!}\left[v(T)-v(T\cup\{i\})\right].
$$

The contributions are reported as percentages of intact peak load and sum to the computed total loss before rounding. Pairwise interactions are evaluated with a Shapley interaction index. Positive interaction denotes an additional loss from combining the two mechanisms; negative interaction denotes overlap.

### 3.3 Failure modes, scatter and sensitivity

The authors classify failure at peak load based on tensile bar yielding and bar-end slip. In selected cases the model is rerun with slightly varied concrete strengths, and the resulting scatter is propagated to the attribution. Full factorial studies at 10% and 20% mass loss are also repeated with alternative model set-ups for the shorter and intermediate beams.

## 4. Results

### 4.1 Residual strength and failure mode

The baseline results with all five mechanisms active are given below. At 10% mass loss, the reported losses are 15.5%, 3.8%, 21.5% and 20.7% for $a/d=1.5,2.5,3.5,5.0$, respectively. At 20% mass loss, the corresponding losses are 33.9%, 35.3%, 46.6% and 46.7%. These are model results, not experimental measurements for these study beams.

[![Table 3: Intact beams and beams with all five corrosion mechanisms active.](/images/rc-beam-corrosion-mechanisms-revised/table-03.png)](/images/rc-beam-corrosion-mechanisms-revised/table-03.png)

*Table 3: Intact beams and beams with all five corrosion mechanisms active. (select the image to view it at full size).*

[![Figure 4: Load-deflection curves of intact beams and beams with all mechanisms active. Dots mark the peak load.](/images/rc-beam-corrosion-mechanisms-revised/figure-04.png)](/images/rc-beam-corrosion-mechanisms-revised/figure-04.png)

*Figure 4: Load-deflection curves of intact beams and beams with all mechanisms active. Dots mark the peak load.*

The short beams develop arch action with inclined compression struts, while the slender beams exhibit flexural behaviour. Deflection capacity falls more rapidly than strength in slender beams: the baseline beam with $a/d=5.0$ drops from 68.5 mm at the intact peak to 23.8 mm at 10% and 12.6 mm at 20% mass loss.

[![Figure 5: FEA contours at the saved step nearest to peak load, showing tensile damage and minimum principal stress for intact and 10% mass-loss beams at a/d = 1.5 and 5.0. The half model is mirrored and displacements are true to scale.](/images/rc-beam-corrosion-mechanisms-revised/figure-05.png)](/images/rc-beam-corrosion-mechanisms-revised/figure-05.png)

*Figure 5: FEA contours at the saved step nearest to peak load, showing tensile damage and minimum principal stress for intact and 10% mass-loss beams at a/d = 1.5 and 5.0. The half model is mirrored and displacements are true to scale.*

[![Figure 6: Failure modes of the 32 combinations at each shear span-to-depth ratio and mass loss.](/images/rc-beam-corrosion-mechanisms-revised/figure-06.png)](/images/rc-beam-corrosion-mechanisms-revised/figure-06.png)

*Figure 6: Failure modes of the 32 combinations at each shear span-to-depth ratio and mass loss.*

### 4.2 Share of each mechanism

For the short beam at 10% mass loss, bond loss accounts for 15.2 percentage points of the computed 15.5-point loss. At 20%, pitting (15.3 points) and bond loss (13.2 points) contribute similar shares. For the two slender beams, pitting accounts for 65–74% of the strength loss at 10% and 20% mass loss. The manuscript cautions that small negative shares can result from the numerical model and must not be interpreted as a benefit of corrosion.

[![Table 4: Shapley shares of the strength loss as percentages of intact peak load.](/images/rc-beam-corrosion-mechanisms-revised/table-04.png)](/images/rc-beam-corrosion-mechanisms-revised/table-04.png)

*Table 4: Shapley shares of the strength loss as percentages of intact peak load. (select the image to view it at full size).*

[![Figure 7: Shapley share of each mechanism in the loss of peak load. Error bars show two standard deviations of the numerical scatter.](/images/rc-beam-corrosion-mechanisms-revised/figure-07.png)](/images/rc-beam-corrosion-mechanisms-revised/figure-07.png)

*Figure 7: Shapley share of each mechanism in the loss of peak load. Error bars show two standard deviations of the numerical scatter.*

### 4.3 Interactions

The computed attribution indicates interaction between pitting and bond loss in the short beam at 20% mass loss (interaction index −26.5), amplification between bond loss and cover cracking at 10% mass loss (index 9.6), and overlap between uniform section loss and pitting in the slender beams at 20%. The manuscript notes that the sum of single-mechanism losses can substantially exceed the combined loss.

[![Figure 8: Shapley interaction index of each pair of mechanisms, as percent of intact peak load. Positive values indicate the pair costs more than the sum of its separate effects.](/images/rc-beam-corrosion-mechanisms-revised/figure-08.png)](/images/rc-beam-corrosion-mechanisms-revised/figure-08.png)

*Figure 8: Shapley interaction index of each pair of mechanisms, as percent of intact peak load. Positive values indicate the pair costs more than the sum of its separate effects.*

### 4.4 Numerical scatter, sensitivity and robustness

The reported standard deviations of one numerical run are 1.4%, 2.5%, 0.3% and 0.3% for the four beam ratios. The study varies element size, mass scaling, hourglass control, concrete fracture energy, dilation angle, anchorage, pit depth and location, and corrosion property relationships. The alternative factorial model set-ups support the ranking of bond loss in the short beam at 10% corrosion and pitting in the intermediate beam at 20%, but the magnitude of total loss in the short and intermediate beams is sensitive to model choices.

[![Table 5: Sensitivity at 10% mass loss with all mechanisms active.](/images/rc-beam-corrosion-mechanisms-revised/table-05.png)](/images/rc-beam-corrosion-mechanisms-revised/table-05.png)

*Table 5: Sensitivity at 10% mass loss with all mechanisms active. (select the image to view it at full size).*

[![Table 6: Median and range of strength loss and Shapley shares across the alternative model set-ups.](/images/rc-beam-corrosion-mechanisms-revised/table-06.png)](/images/rc-beam-corrosion-mechanisms-revised/table-06.png)

*Table 6: Median and range of strength loss and Shapley shares across the alternative model set-ups. (select the image to view it at full size).*

[![Figure 9: Shapley shares in every model set-up. Diamonds mark the baseline.](/images/rc-beam-corrosion-mechanisms-revised/figure-09.png)](/images/rc-beam-corrosion-mechanisms-revised/figure-09.png)

*Figure 9: Shapley shares in every model set-up. Diamonds mark the baseline.*

## 5. Discussion

The reported computation suggests the controlling deterioration mechanism depends on the load path and competing failure modes. For slender beams the local reduced steel cross section at the highest bending moment is particularly important; for short beams, bond and anchorage conditions also matter. The boundary near a shear-to-flexure transition produces larger sensitivity to assumptions, and changes in numerical settings may alter the calculated loss of strength.

The manuscript identifies six important limitations:

1. Validation covers $a/d=2.3$ to 4.7; the cases at 1.5 and 5.0 extrapolate outside that range.
2. Only one beam section, concrete grade and reinforcement arrangement were studied; differential corrosion of stirrups and longitudinal reinforcement is not addressed.
3. A two-dimensional model represents splitting and cover cracking through reduced properties, not explicit cracking.
4. The bond law does not represent very rapid artificial corrosion reliably.
5. The baseline pit position and severity are prescribed; actual pits vary in location and depth.
6. Shapley shares are derived from the specified numerical models and mechanism definitions, not directly measured properties.

The results are research findings under the stated assumptions, not design recommendations or certified residual-capacity values.

## 6. Conclusions

The manuscript concludes that the model reproduces the primary 16-beam validation set with a mean ratio of 0.99 and coefficient of variation of 0.12. In slender beams, pitting contributes the largest share of calculated loss; at $a/d=1.5$ and 10% mass loss, bond deterioration has the largest share in all six model set-ups. At 20% corrosion the short beam exhibits substantial overlapping shares of pitting and bond loss. At $a/d=2.5$ and 10% mass loss, no mechanism can be identified confidently. The authors emphasize the importance of interactions and reporting results from multiple numerical settings.

## Data availability

The authors identify the [Monotonic Flexural Testing of Corroded Reinforced Concrete Beams Database](https://doi.org/10.5281/zenodo.8062007) as their validation data source (CC BY 4.0). The manuscript states that the model generator, finite element input files, computed curves and analysis scripts are available from the authors on reasonable request. They are not included in the supplied PDF or in this website package.

## Acknowledgment and AI disclosure

The revised manuscript states:

> This study builds on the M.Tech project of the second author at SNGCE, supervised by the third author. AI tools were used in this study.

## Competing interests

The authors declare no competing interests.

## References

The references below are transcribed from the revised manuscript. Reference 33 remains incomplete and requires author confirmation. No missing bibliographic details have been invented.

**[1]** M. Pahlavan Mosavari, A. Karamodin, and M. R. Esfahani, “Corrosion induced failure mode in reinforced concrete beams based on experiments and finite element predictions,” Sci. Rep., vol. 16, no. 1, 31928, 2026. DOI: <https://doi.org/10.1038/s41598-026-60623-6>

**[2]** T.-Y. Xiang, C. Jiang, X. Gu, and P. Yu, “Experimental study on flexural and shear bearing capacities of naturally corroded RC beams,” Procedia Struct. Integr., vol. 85, pp. 1380–1387, 2026. DOI: <https://doi.org/10.1016/j.prostr.2026.08.130>

**[3]** J. T. Huang, D. Yu, Y. Cao, and C. Fu, “Flexural performance of reinforced concrete beams subjected to accelerated non-uniform corrosion,” Mater. Struct., vol. 57, no. 1, 23, 2024. DOI: <https://doi.org/10.1617/s11527-023-02292-9>

**[4]** M. Xia and R. Guo, “Flexural performance of pre-damaged RC beams under chloride-induced corrosion,” Case Stud. Constr. Mater., vol. 26, e06840, 2026. DOI: <https://doi.org/10.1016/j.cscm.2026.e06840>

**[5]** W. Li, J. Huang, Y. Lu, Y. Zhou, W. N. Mansour, M.-F. Kai, S. Qin, and P. Wang, “Steel corrosion induced shear performance deterioration of RC beams: Experimental investigation and numerical simulation,” Case Stud. Constr. Mater., vol. 20, e03266, 2024. DOI: <https://doi.org/10.1016/j.cscm.2024.e03266>

**[6]** D. Coronelli, “Resistance of corroded RC beams: Extending fib Model Code 2010 models,” Struct. Concr., vol. 21, no. 5, pp. 1747–1762, 2020. DOI: <https://doi.org/10.1002/suco.201900311>

**[7]** A. Bontempi, N. Di Stefano, P. Pizzini, and F. Minelli, “An enhanced analytical model for predicting shear strength in reinforced concrete beams with corroded reinforcement,” Struct. Concr., vol. 27, no. 2, pp. 1723–1746, 2026. DOI: <https://doi.org/10.1002/suco.70463>

**[8]** X. Xue and L. Lin, “Predicting the shear strength of concrete beams with corroded rebar: A review and synthesis,” Struct. Infrastruct. Eng., pp. 1–17, 2025. DOI: <https://doi.org/10.1080/15732479.2025.2499512>

**[9]** A. Conforti, A. Baldassari, and A. Piemonti, “From section to structure: Assessing the impact of localized corrosion on reinforced concrete beams,” Struct. Concr., vol. 27, no. 6, pp. 9547–9559, 2026. DOI: <https://doi.org/10.1002/suco.70608>

**[10]** N. Reckinger, S. Haefliger, K. Thoma, and W. Kaufmann, “Modeling locally corroded reinforced concrete structures in non-linear finite element analyses,” Struct. Concr., vol. 26, no. 6, pp. 9121–9142, 2025. DOI: <https://doi.org/10.1002/suco.70165>

**[11]** B. Belletti, B. Calcavecchia, D. Ferretti, and S. Ravasini, “Capacity assessment of uncorroded and corroded dapped-end beams by NLFE and strut-and-tie based methods,” Struct. Concr., vol. 25, no. 2, pp. 1275–1304, 2024. DOI: <https://doi.org/10.1002/suco.202301020>

**[12]** H. A. Ahmed, H. Salem, and R. Fadallah, “Structural performance of corroded RC beams with recycled aggregate: A parametric FEM study and UHPC strengthening approach,” J. Eng. Appl. Sci., vol. 73, no. 1, 315, 2026. DOI: <https://doi.org/10.1186/s44147-026-01170-9>

**[13]** B. Matthews, A. Palermo, T. M. Logan, and A. Scott, “Database and optimized machine learning prediction of the deteriorated response of corroded reinforced concrete beams,” Dev. Built Environ., vol. 19, 100527, 2024. DOI: <https://doi.org/10.1016/j.dibe.2024.100527>

**[14]** S. A. Yehia, M. Ahmed, A. B. Hussein, V. I. Patel, Q. Q. Liang, S. E. Fayed, A. A. Hamoda, and R. I. Shahin, “The development and optimization of machine learning models for predicting the shear capacity of corroded reinforced concrete beams,” Buildings, vol. 16, no. 10, 2037, 2026. DOI: <https://doi.org/10.3390/buildings16102037>

**[15]** G. Shao, S. Zou, G. Zhang, and T. Huang, “Interpretable ensemble learning framework for shear strength assessment of corroded reinforced concrete beams,” Sci. Rep., vol. 16, no. 1, 21410, 2026. DOI: <https://doi.org/10.1038/s41598-026-54636-4>

**[16]** X. Ni, R. Zhang, J. Gu, Q. Zhang, and G. Xu, “Mechanism-guided transfer learning for shear capacity prediction of corroded reinforced concrete beams under limited data,” Adv. Struct. Eng., 2026. DOI: <https://doi.org/10.1177/13694332261507471>

**[17]** T. Potisuk, C. C. Higgins, T. H. Miller, and S. C. S. Yim, “Finite element analysis of reinforced concrete beams with corrosion subjected to shear,” Adv. Civ. Eng., vol. 2011, 706803, 2011. DOI: <https://doi.org/10.1155/2011/706803>

**[18]** T. K. Nguyen and N. T. Nguyen, “Finite element investigation of the shear performance of corroded RC deep beams without shear reinforcement,” Case Stud. Constr. Mater., vol. 15, e00757, 2021. DOI: <https://doi.org/10.1016/j.cscm.2021.e00757>

**[19]** D. Coronelli, R. François, H. Dang, and W. Zhu, “Strength of corroded RC beams with bond deterioration,” J. Struct. Eng., vol. 145, no. 10, 04019097, 2019. DOI: <https://doi.org/10.1061/(ASCE)ST.1943-541X.0002358>

**[20]** J. Lubliner, J. Oliver, S. Oller, and E. Oñate, “A plastic-damage model for concrete,” Int. J. Solids Struct., vol. 25, no. 3, pp. 299–326, 1989. DOI: <https://doi.org/10.1016/0020-7683(89)90050-4>

**[21]** J. Lee and G. L. Fenves, “Plastic-damage model for cyclic loading of concrete structures,” J. Eng. Mech., vol. 124, no. 8, pp. 892–900, 1998. DOI: <https://doi.org/10.1061/(ASCE)0733-9399(1998)124:8(892)>

**[22]** Journal of Scientific Computing & Research, “CDP Calculator.” <https://www.jscr.in/tools/cdp-calculator> (accessed 27 December 2026).

**[23]** S. Popovics, “A numerical approach to the complete stress-strain curve of concrete,” Cem. Concr. Res., vol. 3, no. 5, pp. 583–599, 1973. DOI: <https://doi.org/10.1016/0008-8846(73)90096-3>

**[24]** International Federation for Structural Concrete (fib), fib Model Code for Concrete Structures 2010. Berlin: Ernst & Sohn, 2013.

**[25]** Journal of Scientific Computing & Research, “Steel Calculator.” <https://www.jscr.in/tools/steel-calculator> (accessed 27 December 2026).

**[26]** S. Imperatore, Z. Rinaldi, and C. Drago, “Degradation relationships for the mechanical properties of corroded steel rebars,” Constr. Build. Mater., vol. 148, pp. 219–230, 2017. DOI: <https://doi.org/10.1016/j.conbuildmat.2017.04.209>

**[27]** Z. Ying, J. Li, and J. Zhao, “Statistical analysis of apparent morphology and characteristics of corroded rebars of concrete in the marine environment,” Front. Mater., vol. 11, 1478186, 2024. DOI: <https://doi.org/10.3389/fmats.2024.1478186>

**[28]** M. Blomfors, K. Zandi, K. Lundgren, and D. Coronelli, “Engineering bond model for corroded reinforcement,” Eng. Struct., vol. 156, pp. 394–410, 2018. DOI: <https://doi.org/10.1016/j.engstruct.2017.11.030>

**[29]** D. Coronelli and P. Gambarova, “Structural assessment of corroded reinforced concrete beams: Modeling guidelines,” J. Struct. Eng., vol. 130, no. 8, pp. 1214–1224, 2004. DOI: <https://doi.org/10.1061/(ASCE)0733-9445(2004)130:8(1214)>

**[30]** B. Matthews, A. Palermo, and A. Scott, “Monotonic flexural testing of corroded reinforced concrete beams database,” Zenodo, 2023. DOI: <https://doi.org/10.5281/zenodo.8062007>

**[31]** J. Rodriguez, L. M. Ortega, and J. Casal, “Load carrying capacity of concrete structures with corroded reinforcement,” Constr. Build. Mater., vol. 11, no. 4, pp. 239–248, 1997. DOI: <https://doi.org/10.1016/S0950-0618(97)00043-3>

**[32]** G. J. Al-Sulaimani et al., “Influence of corrosion and cracking on bond behavior and strength of reinforced concrete member,” ACI Struct. J., vol. 87, no. 2, 1990. DOI: <https://doi.org/10.14359/2732>

**[33]** Lee et al., 1999. [Full details to be completed by the authors.] Data taken from [30], which cites this source.

**[34]** P. S. Mangat and M. S. Elgarf, “Flexural strength of concrete beams with corroding reinforcement,” ACI Struct. J., vol. 96, no. 1, 1999. DOI: <https://doi.org/10.14359/606>

**[35]** L. S. Shapley, “A value for n-person games,” in Contributions to the Theory of Games II. Princeton, NJ: Princeton University Press, 1953, pp. 307–318. DOI: <https://doi.org/10.1515/9781400881970-018>

**[36]** M. Grabisch and M. Roubens, “An axiomatic approach to the concept of interaction among players in cooperative games,” Int. J. Game Theory, vol. 28, no. 4, pp. 547–565, 1999. DOI: <https://doi.org/10.1007/s001820050125>

**[37]** J. Liu, X. Luo, and Q. Chen, “Degradation of steel rebar tensile properties affected by longitudinal non-uniform corrosion,” Materials, vol. 16, no. 7, 2917, 2023. DOI: <https://doi.org/10.3390/ma16072917>

