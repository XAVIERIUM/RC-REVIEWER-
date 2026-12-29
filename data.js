/* CE Reviewer content.
   Source: RC Design (Gillesania, 2nd ed., NSCP 2001), condensed reference.
   Page numbers "p.N" refer to the printed book pages.
   Items marked "Book check" are places where the book text looks wrong or differs from current practice.
   Practice questions are written for this reviewer and are NOT from the book. */

window.REVIEWER = {
  title: "Reinforced Concrete Design Reviewer",
  subtitle: "Gillesania, 2nd ed., NSCP 2001 (units: N, mm, MPa)",
  note: "For current practice use NSCP 2015, which has different load and strength reduction factors.",
  credit: {
    quote: "\u201cCommit your works to the LORD and your plans will be achieved.\u201d (Proverbs 16:3, BSB)",
    verse: "You can do this. Every page you read and every problem you try brings you one step closer to your goal. Mistakes are part of learning, so keep going, and remember to rest too.",
    by: "Made by Prof.X together with Jazjaz"
  },
  chapters: [
    /* ---------------------------------------------------------- */
    {
      id: "ch1",
      num: 1,
      title: "Materials, Cover and Loads",
      pages: "p.1-24",
      sections: [
        {
          id: "ch1-materials",
          title: "Concrete and steel properties",
          pages: "p.1-2",
          html: String.raw`
<p>Concrete properties used in design. Units: N, mm, MPa.</p>
<div class="formula">$$E_c = w_c^{1.5}\,0.043\sqrt{f'_c} \qquad E_c = 4700\sqrt{f'_c}\ \text{(normal weight)}$$</div>
<ul class="kp">
  <li>$w_c$ = 1500 to 2500 kg/m³ (concrete unit weight). $f'_c$ in MPa.</li>
  <li>$E_s = 200\,000$ MPa (steel). $\gamma_{conc} = 23.5$ kN/m³.</li>
  <li>Concrete strain at peak stress ≈ 0.002. Ultimate strain used in design: 0.003.</li>
</ul>
<h3>Strength gain with age</h3>
<div class="formula">$$S_{28} = S_7 + 2.5\sqrt{S_7}\qquad S_{28} = 18.61\,\frac{C}{W} - 5.24$$</div>
<p>Use the first form when you know the 7-day strength $S_7$ (MPa).</p>
<h3>Estimated strength from water-cement ratio</h3>
<p>Maximum w/c ratio (non-air / air), no data available:</p>
<div class="table-wrap"><table>
  <thead><tr><th>f'c (MPa)</th><th class="num">17</th><th class="num">20</th><th class="num">25</th><th class="num">30</th></tr></thead>
  <tbody><tr><td>w/c non-air / air</td><td class="num">0.66 / 0.54</td><td class="num">0.60 / 0.49</td><td class="num">0.50 / 0.39</td><td class="num">0.40 / -</td></tr></tbody>
</table></div>
<p class="note-small">Estimated f'c (MPa) for w/c 0.40, 0.45, 0.50, 0.55, 0.60, 0.65, 0.70:</p>
<div class="table-wrap"><table>
  <thead><tr><th>w/c</th><th class="num">0.40</th><th class="num">0.45</th><th class="num">0.50</th><th class="num">0.55</th><th class="num">0.60</th><th class="num">0.65</th><th class="num">0.70</th></tr></thead>
  <tbody>
    <tr><td>Non-air</td><td class="num">37.2</td><td class="num">33.8</td><td class="num">29.6</td><td class="num">26.2</td><td class="num">23.4</td><td class="num">20.7</td><td class="num">18.6</td></tr>
    <tr><td>Air</td><td class="num">29.6</td><td class="num">26.9</td><td class="num">24.1</td><td class="num">21.4</td><td class="num">18.6</td><td class="num">16.5</td><td class="num">15.2</td></tr>
  </tbody>
</table></div>
<h3>Required mix strength</h3>
<div class="formula">$$f'_{cr} = \max\big(f'_c + 1.34s,\; f'_c + 2.33s - 3.5\big)$$</div>
<p>If no standard deviation $s$ is available: $f'_c<20$: add 7; $20$ to $35$: add 8.5; $>35$: add 10 MPa.</p>
<h3>Steel</h3>
<ul class="kp">
  <li>Design $f_y \le 550$ MPa for non-prestressed steel.</li>
  <li>Grade 40: $f_y = 276$ MPa. Grade 50: $f_y = 345$ MPa. Grade 60: $f_y = 414$ MPa.</li>
</ul>
<div class="table-wrap"><table>
  <thead><tr><th>Bar #</th><th class="num">Diameter (mm)</th><th class="num">Area (mm²)</th></tr></thead>
  <tbody>
    <tr><td>3</td><td class="num">9.52</td><td class="num">71</td></tr>
    <tr><td>4</td><td class="num">12.7</td><td class="num">129</td></tr>
    <tr><td>5</td><td class="num">15.88</td><td class="num">200</td></tr>
    <tr><td>6</td><td class="num">19.05</td><td class="num">284</td></tr>
    <tr><td>7</td><td class="num">22.22</td><td class="num">387</td></tr>
    <tr><td>8</td><td class="num">25.4</td><td class="num">510</td></tr>
    <tr><td>9</td><td class="num">28.65</td><td class="num">645</td></tr>
    <tr><td>10</td><td class="num">32.26</td><td class="num">819</td></tr>
    <tr><td>11</td><td class="num">35.81</td><td class="num">1006</td></tr>
    <tr><td>14</td><td class="num">43</td><td class="num">1452</td></tr>
    <tr><td>18</td><td class="num">57.33</td><td class="num">2581</td></tr>
  </tbody>
</table></div>
<h3>Spacing and aggregate size</h3>
<ul class="kp">
  <li>Coarse aggregate maximum size: 1/5 of form width, 1/3 of slab depth, or 3/4 of clear bar spacing.</li>
  <li>Clear spacing between bars in a layer: at least $d_b$ and 25 mm. Between layers: at least 25 mm.</li>
  <li>Columns: at least $1.5d_b$ and 40 mm. Walls and slabs (main bars): at most $3h$ and 450 mm.</li>
  <li>Bundles: at most 4 bars, inside ties or stirrups. Bars larger than 32 mm are not bundled in beams. Cut-offs staggered 40$d_b$.</li>
  <li>For spacing and cover of bundles, use the equivalent-area diameter.</li>
</ul>
`
        },
        {
          id: "ch1-cover",
          title: "Concrete cover",
          pages: "p.1-2",
          html: String.raw`
<p>Minimum cover in mm, cast-in-place concrete.</p>
<div class="table-wrap"><table>
  <thead><tr><th>Condition</th><th class="num">Cover (mm)</th></tr></thead>
  <tbody>
    <tr><td>Cast against earth</td><td class="num">75</td></tr>
    <tr><td>Earth or weather, bars 20 to 36 mm</td><td class="num">50</td></tr>
    <tr><td>Earth or weather, bars 16 mm or less</td><td class="num">40</td></tr>
    <tr><td>Not exposed: slab, wall, joist (bars up to 32 mm)</td><td class="num">20</td></tr>
    <tr><td>Beam or column (bars, ties, spirals)</td><td class="num">40</td></tr>
    <tr><td>Shell, bars 20 mm or more / 16 mm or less</td><td class="num">20 / 15</td></tr>
  </tbody>
</table></div>
<h3>Precast and prestressed (summary)</h3>
<ul class="kp">
  <li>Precast, weather: wall panel 20 mm; other bars 20 to 32 mm 40 mm; 16 mm or less 30 mm.</li>
  <li>Precast, not exposed: slab or wall 15 mm; beam or column main bars $d_b$ (15 to 40 mm); ties 10 mm; shell 15 / 10 mm.</li>
  <li>Prestressed, against earth 75 mm. Weather: slab, wall, joist 25 mm; other 40 mm.</li>
  <li>Prestressed, not exposed: slab 20 mm; beam main bars 40 mm; ties 25 mm; shell (16 mm or less) 10 mm.</li>
</ul>
<div class="note tip"><span class="note-tag">Tip</span>Bundle cover uses the equivalent diameter. It need not exceed 50 mm (75 mm if cast against earth).</div>
`
        },
        {
          id: "ch1-hooks",
          title: "Hooks and bends",
          pages: "p.1-2",
          html: String.raw`
<div class="table-wrap"><table>
  <thead><tr><th>Type</th><th>Standard hook</th></tr></thead>
  <tbody>
    <tr><td>180° hook</td><td>Extension $4d_b$, at least 65 mm</td></tr>
    <tr><td>90° hook</td><td>Extension $12d_b$</td></tr>
    <tr><td>Stirrup or tie, bars 16 mm or less</td><td>90° + $6d_b$</td></tr>
    <tr><td>Stirrup or tie, bars 20 to 25 mm</td><td>90° + $12d_b$</td></tr>
    <tr><td>Stirrup or tie, bars 25 mm or less</td><td>135° + $6d_b$</td></tr>
  </tbody>
</table></div>
<p><strong>Minimum inside bend diameter:</strong></p>
<div class="table-wrap"><table>
  <thead><tr><th>Bar size</th><th>Minimum inside bend diameter</th></tr></thead>
  <tbody>
    <tr><td>10 to 25 mm</td><td>$6d_b$</td></tr>
    <tr><td>28 to 32 mm</td><td>$8d_b$</td></tr>
    <tr><td>36 mm</td><td>$10d_b$</td></tr>
    <tr><td>Stirrups 16 mm or less</td><td>$4d_b$</td></tr>
  </tbody>
</table></div>
`
        },
        {
          id: "ch1-loads",
          title: "Live loads, roof loads and wind",
          pages: "p.1-24",
          html: String.raw`
<p>Live load patterns to check: full live load on two adjacent spans, and live load on alternate spans.</p>
<h3>Uniform live load (Pa) and concentrated load (N)</h3>
<div class="table-wrap"><table>
  <thead><tr><th>Occupancy</th><th class="num">Uniform (Pa)</th><th class="num">Concentrated (N)</th></tr></thead>
  <tbody>
    <tr><td>Armory</td><td class="num">7200</td><td class="num">-</td></tr>
    <tr><td>Assembly, fixed seats / movable / stage</td><td class="num">2400 / 4800 / 6000</td><td class="num">-</td></tr>
    <tr><td>Cornice or residential balcony</td><td class="num">3000</td><td class="num">-</td></tr>
    <tr><td>Exits</td><td class="num">4800</td><td class="num">-</td></tr>
    <tr><td>Garage: storage / repair, private cars</td><td class="num">4800 / 2400</td><td class="num">-</td></tr>
    <tr><td>Hospital ward</td><td class="num">2000</td><td class="num">4500</td></tr>
    <tr><td>Library: reading room / stacks</td><td class="num">3000 / 6000</td><td class="num">4500 / 6700</td></tr>
    <tr><td>Manufacturing: light / heavy</td><td class="num">3600 / 6000</td><td class="num">8900 / 13400</td></tr>
    <tr><td>Office</td><td class="num">2400</td><td class="num">8900</td></tr>
    <tr><td>Printing press: printing / composing</td><td class="num">7200 / 4800</td><td class="num">11200 / 8900</td></tr>
    <tr><td>Residential</td><td class="num">2000</td><td class="num">-</td></tr>
    <tr><td>Grandstand</td><td class="num">4800</td><td class="num">-</td></tr>
    <tr><td>School classroom</td><td class="num">2000</td><td class="num">4500</td></tr>
    <tr><td>Sidewalk or driveway</td><td class="num">12000</td><td class="num">-</td></tr>
    <tr><td>Storage: light / heavy</td><td class="num">6000 / 12000</td><td class="num">-</td></tr>
    <tr><td>Store: retail / wholesale</td><td class="num">3600 / 4800</td><td class="num">8900 / 13400</td></tr>
    <tr><td>Low-cost housing</td><td class="num">1500</td><td class="num">-</td></tr>
  </tbody>
</table></div>
<ul class="kp">
  <li>Rest room: use the occupancy it serves (at most 2400 Pa). Roof deck: use the area served.</li>
</ul>

<h3>Roof live load (Pa)</h3>
<p>Tributary area: 0 to 20 m² / 21 to 60 m² / over 60 m².</p>
<div class="table-wrap"><table>
  <thead><tr><th>Roof type</th><th class="num">0 to 20 m²</th><th class="num">21 to 60 m²</th><th class="num">Over 60 m²</th></tr></thead>
  <tbody>
    <tr><td>Flat, or rise less than 1:3 (arch less than 1/8)</td><td class="num">1000</td><td class="num">800</td><td class="num">600</td></tr>
    <tr><td>Rise 1:3 to less than 1:1 (arch 1/8 to less than 3/8)</td><td class="num">800</td><td class="num">700</td><td class="num">600</td></tr>
    <tr><td>Rise 1:1 or more</td><td class="num" colspan="3">600 for all areas</td></tr>
    <tr><td>Awning</td><td class="num" colspan="3">250</td></tr>
    <tr><td>Greenhouse</td><td class="num" colspan="3">500</td></tr>
  </tbody>
</table></div>

<h3>Special loads (Pa unless noted)</h3>
<ul class="kp">
  <li>Construction walkway 7200. Bleacher seats 1750. Gridiron 3600.</li>
  <li>Loft or sheave wells: 3650 vertical and 3650 lateral.</li>
  <li>Ceiling over stage 1000; other ceilings 500. Lateral load on partitions 250.</li>
  <li>Elevators: 2 × total load. Cranes: vertical 1.25 × total, lateral 0.10 × total.</li>
  <li>Railing, lateral: 750 (exit, more than 50 occupants), otherwise 300.</li>
</ul>

<h3>Wind</h3>
<div class="table-wrap"><table>
  <thead><tr><th>Zone</th><th class="num">Basic wind speed (kph)</th><th class="num">$q_s$ (Pa)</th></tr></thead>
  <tbody>
    <tr><td>I</td><td class="num">200</td><td class="num">2000</td></tr>
    <tr><td>II</td><td class="num">175</td><td class="num">1500</td></tr>
    <tr><td>III</td><td class="num">150</td><td class="num">1000</td></tr>
  </tbody>
</table></div>
<p>Coefficients: positive = pressure, negative = suction.</p>
<ul class="kp">
  <li>Flat vertical face: 1.2.</li>
  <li>Closed building: windward wall 0.8, leeward wall 0.4 (suction).</li>
  <li>Roof, windward: $1.3\sin\theta - 0.5$. Roof, leeward: 0.5 (suction).</li>
  <li>Wind along length: 0.9 / 0.8, as printed in the reference.</li>
  <li>Arched roof crown: about 0.5 to 0.8.</li>
  <li>Open-sided: $1.3 - 1.3\sin\theta$ or $1.3\sin\theta - 0.1$.</li>
  <li>Chimney or tank: circle 0.65, octagon 0.80, hexagon 0.60, square 1.0.</li>
  <li>Other shapes: see figures on p.16 to 20 of the book.</li>
</ul>
`
        },
        {
          id: "ch1-combos",
          title: "Load combinations (NSCP 2001)",
          pages: "p.21-24",
          html: String.raw`
<p>Use the NSCP 2001 update set (p.23):</p>
<div class="formula">$$1.4D + 1.7L \quad \text{(minimum for any D, L, W, E or H case)}$$</div>
<div class="formula">$$0.75\,(1.4D + 1.7L + 1.7W) \qquad \text{with } L \text{ full and zero}$$</div>
<div class="formula">$$0.9D + 1.3W$$</div>
<div class="formula">$$1.1D + 1.3L + 1.1E \qquad\qquad 0.9D + 1.1E$$</div>
<div class="formula">$$1.4D + 1.7L + 1.7H \qquad\qquad 0.9D \text{ replaces } 1.4D \text{ (L = 0) if D or L offsets H}$$</div>
<ul class="kp">
  <li>Fluid load F: add $1.4F$ where L is present. Impact goes in L. Post-tension jacking load: factor 1.2.</li>
  <li>Settlement, creep, shrinkage, temperature T: $0.75(1.4D + 1.4T + 1.7L) \ge 1.4(D+T)$.</li>
</ul>
<div class="note warn"><span class="note-tag">Book check</span>p.24 prints $1.75$ in the T-combination. The correct factor is $1.4$ as shown above.</div>
<p>Older set (p.21): $0.75(1.4D + 1.7L + 1.87E)$ and $0.9D + 1.43E$.</p>
<h3>Strength reduction factors φ</h3>
<div class="table-wrap"><table>
  <thead><tr><th>Action</th><th class="num">φ</th></tr></thead>
  <tbody>
    <tr><td>Flexure and axial tension</td><td class="num">0.90</td></tr>
    <tr><td>Spiral column</td><td class="num">0.75</td></tr>
    <tr><td>Tied column</td><td class="num">0.70</td></tr>
    <tr><td>Shear and torsion</td><td class="num">0.85</td></tr>
    <tr><td>Bearing</td><td class="num">0.70</td></tr>
    <tr><td>Post-tension anchorage</td><td class="num">0.85</td></tr>
  </tbody>
</table></div>
`
        },
        {
          id: "ch1-fbd",
          title: "Free body diagrams (supplementary)",
          pages: "Not from book",
          html: String.raw`
<div class="note warn"><span class="note-tag">Not from book</span>These free body diagrams are not in the Gillesania book. They were found online and are used here for study only. Each one credits its source. Check the image license before publishing the site.</div>
<p>A free body diagram (FBD) shows one member with every external load and support reaction drawn on it. Then the equilibrium equations are applied: $\sum F_y = 0$, $\sum F_x = 0$, and $\sum M = 0$.</p>

<h3>1. Simply supported beam, point load at midspan</h3>
<figure class="fbd"><img src="assets/img/fbd/beam-point-load-reactions.png" alt="Simply supported beam with point load F at midspan, reactions R1 and R2"><figcaption>Source: <a href="https://www.ilearnengineering.com/civil/calculating-the-reaction-forces-in-a-simply-supported-beam" target="_blank" rel="noopener">ilearnengineering.com</a></figcaption></figure>
<div class="formula">$$\sum M_A = 0:\ -F\frac{L}{2} + R_2 L = 0 \;\Rightarrow\; R_2 = \frac{F}{2}\qquad R_1 = F - R_2 = \frac{F}{2}$$</div>

<h3>2. Simply supported beam, uniform load w</h3>
<figure class="fbd"><img src="assets/img/fbd/beam-uniform-load.png" alt="Simply supported beam with uniform load w over span L"><figcaption>Source: <a href="https://leancrew.com/all-this/2024/04/moment-diagrams-for-simply-supported-beams/" target="_blank" rel="noopener">leancrew.com</a></figcaption></figure>
<div class="formula">$$R_1 = R_2 = \frac{wL}{2}$$</div>
<p>The total load is $wL$, and it is shared equally by the two symmetric supports.</p>

<h3>3. Symmetric beam: reactions and cut section</h3>
<figure class="fbd"><img src="assets/img/fbd/beam-symmetric-reactions-qL2.jpg" alt="Free body diagram of a symmetric simply supported beam showing reactions qL/2 and a cut section"><figcaption>Source: <a href="https://slideshare.net/slideshow/shear-force-and-bending-moment-diagram-for-simply-supported-beam-1p/238656985" target="_blank" rel="noopener">SlideShare, shear force and bending moment diagram</a></figcaption></figure>
<p>Because the beam and loading are symmetric, each reaction is $qL/2$. To find the internal shear and moment at a section $x$, cut the beam and draw the free body of one part. Then use $V = R_1 - qx$ and $M = R_1 x - qx^2/2$.</p>

<h3>4. Column with eccentric axial load</h3>
<figure class="fbd"><img src="assets/img/fbd/column-eccentric-load.png" alt="Column with load P applied at eccentricity e, shown as P plus a moment Pe"><figcaption>Source: <a href="https://skyciv.com/docs/tutorials/reinforced-concrete-tutorials/what-is-a-column-interaction-curve/" target="_blank" rel="noopener">SkyCiv</a></figcaption></figure>
<p>An axial load $P$ placed at distance $e$ from the centroid is equal to a centered load $P$ plus a moment $M = Pe$. Use this to find the combined axial load and moment on a column.</p>
`
        }
      ],
      quiz: [
        {
          q: "Using the normal-weight formula, what is $E_c$ (MPa) for $f'_c = 25$ MPa?",
          options: ["$4700\\sqrt{25} = 23\\,500$", "$4700 \\times 25 = 117\\,500$", "$0.043\\sqrt{25} = 0.215$", "$200\\,000$"],
          answer: 0,
          explain: "Normal weight concrete: $E_c = 4700\\sqrt{f'_c} = 4700 \\times 5 = 23\\,500$ MPa. $E_s = 200\\,000$ MPa is the steel modulus, not concrete."
        },
        {
          q: "A 19.05 mm bar (#6) has a 180° standard hook. What is the hook extension?",
          options: ["$12 d_b = 228.6$ mm", "$4 d_b = 76.2$ mm (at least 65 mm)", "$6 d_b = 114.3$ mm", "$8 d_b = 152.4$ mm"],
          answer: 1,
          explain: "180° hook extension is $4d_b = 4 \\times 19.05 = 76.2$ mm, which is more than the 65 mm minimum."
        },
        {
          q: "Minimum cover for a beam with main bars (cast-in-place, not exposed to weather) is:",
          options: ["20 mm", "25 mm", "40 mm", "75 mm"],
          answer: 2,
          explain: "Beam or column (bars, ties, spirals): 40 mm, from the cover table on p.1-2."
        },
        {
          q: "A simply supported beam of span L carries a point load F at midspan. What is each reaction? (Not from book)",
          options: ["F", "F/2", "FL/2", "wL/2"],
          answer: 1,
          explain: "Symmetric point load at midspan: R1 = R2 = F/2. See the free body diagram in the Free body diagrams section."
        }
      ]
    },

    /* ---------------------------------------------------------- */
    {
      id: "ch2",
      num: 2,
      title: "Beams and One-Way Slabs",
      pages: "p.25-86",
      sections: [
        {
          id: "ch2-assumptions",
          title: "Assumptions and stress block",
          pages: "p.25-26",
          html: String.raw`
<ul class="kp">
  <li>Plane sections stay plane (strain is linear over depth). Deep beam if $h/L > 2/5$ (continuous) or $> 4/5$ (simple).</li>
  <li>Ultimate concrete strain $\varepsilon_{cu} = 0.003$.</li>
  <li>Steel stress $f_s = E_s \varepsilon_s \le f_y$.</li>
  <li>Concrete in tension is ignored. Stress block: $0.85f'_c$ over depth $a = \beta_1 c$.</li>
</ul>
<div class="formula">$$\beta_1 = 0.85 \quad (f'_c \le 30)\qquad \beta_1 = 0.85 - \frac{0.05\,(f'_c - 30)}{7} \ge 0.65 \quad (f'_c > 30)$$</div>
<div class="note warn"><span class="note-tag">Book check</span>p.26 shows an older form $\beta_1 = 0.85 - 0.008(f'_c - 30)$. Use the 2001 update above.</div>
`
        },
        {
          id: "ch2-singly",
          title: "Singly reinforced rectangular beams",
          pages: "p.26-33",
          html: String.raw`
<div class="formula">$$a = \frac{A_s f_y}{0.85 f'_c\, b}\qquad \rho = \frac{A_s}{bd}\qquad \omega = \frac{\rho f_y}{f'_c}$$</div>
<div class="formula">$$M_n = f'_c\,\omega\,b\,d^2\,(1 - 0.59\omega)\qquad M_u = \phi M_n = \phi R_u b d^2$$</div>
<div class="formula">$$R_u = f'_c\,\omega\,(1 - 0.59\omega)\qquad \rho = \frac{0.85 f'_c}{f_y}\left[1 - \sqrt{1 - \frac{2R_u}{0.85 f'_c}}\right]$$</div>
<h3>Balanced and limit ratios</h3>
<div class="formula">$$c_b = \frac{600d}{600 + f_y}\qquad \rho_b = \frac{0.85 f'_c \beta_1}{f_y}\cdot\frac{600}{600 + f_y}$$</div>
<div class="formula">$$\rho_{max} = 0.75\rho_b\qquad \rho_{min} = \frac{1.4}{f_y}$$</div>
<div class="formula">$$A_{s,min} = \frac{\sqrt{f'_c}\,b_w d}{4 f_y} \ge \frac{1.4\,b_w d}{f_y}$$</div>
<p>For a T-section with the flange in tension: use the smaller of $\dfrac{\sqrt{f'_c}\,b_w d}{2f_y}$ or the formula above with $b_w$ replaced by the flange width. The minimum does not apply if $A_s \ge \frac{4}{3}$ of the required steel.</p>
<p>Slabs and footings: use shrinkage and temperature steel, spacing at most $3h$ and 450 mm.</p>

<h3>Design: size unknown</h3>
<ol>
  <li>Assume self weight is 20 to 25% of $(D+L)$, then find $M_u$.</li>
  <li>Try $\rho = 0.5$ to $0.6\rho_b$ (and at least $\rho_{min}$). Get $\omega$.</li>
  <li>Find $bd^2$ from $M_u$. Take $d = 1.5b$ to $2b$ and round. Check minimum $h$ and self weight.</li>
  <li>Find $A_s = \rho b d$ and select bars.</li>
</ol>
<h3>Design: size known</h3>
<p>Find $M_{u,max}$ at $\rho_{max}$. If $M_u \le M_{u,max}$: $R_u = \dfrac{M_u}{\phi b d^2}$, then $\rho$, then $A_s$. Otherwise the beam needs compression steel (doubly reinforced, see Chapter 3).</p>
<h3>Analysis: steel area known</h3>
<ul class="kp">
  <li>If $\rho \le \rho_b$: $M_u = \phi f'_c\,\omega\,b d^2(1 - 0.59\omega)$.</li>
  <li>If $\rho > \rho_b$ (steel does not yield): solve $600A_s(d - c) = 0.85 f'_c \beta_1 b c^2$ for $c$, then $f_s = 600(d-c)/c$, then $M_u = \phi A_s f_s (d - a/2)$.</li>
  <li>If $\rho < \rho_{min}$: the steel area is not adequate.</li>
</ul>
<h3>Non-rectangular sections</h3>
<p>Split the compression area into simple parts. $C = \sum C_i = T$ and $M_u = \phi\sum(\text{force} \times \text{arm})$.</p>

<div class="example">
  <div class="ex-title">Worked check (not from book)</div>
  <div class="ex-row"><div class="ex-k">Given</div><div class="ex-v">$b = 300$ mm, $d = 500$ mm, $A_s = 1500$ mm², $f'_c = 28$ MPa, $f_y = 414$ MPa</div></div>
  <div class="ex-row"><div class="ex-k">Required</div><div class="ex-v">$\phi M_n$ in kN·m</div></div>
  <div class="ex-row"><div class="ex-k">Solution</div><div class="ex-v">$a = \dfrac{1500(414)}{0.85(28)(300)} = 86.97$ mm. $M_n = 1500(414)(500 - 43.49) = 283.5\times10^6$ N·mm.</div></div>
  <div class="ex-row"><div class="ex-k">Answer</div><div class="ex-v">$\phi M_n = 0.90 \times 283.5 = 255.1$ kN·m</div></div>
</div>
`
        },
        {
          id: "ch2-deflection",
          title: "Minimum thickness and deflection",
          pages: "p.33-50",
          html: String.raw`
<p>Minimum thickness $h$ for non-prestressed members that do not support damageable elements:</p>
<div class="table-wrap"><table>
  <thead><tr><th>Member</th><th class="num">Simply supported</th><th class="num">One end continuous</th><th class="num">Both ends continuous</th><th class="num">Cantilever</th></tr></thead>
  <tbody>
    <tr><td>Solid one-way slab</td><td class="num">$L/20$</td><td class="num">$L/24$</td><td class="num">$L/28$</td><td class="num">$L/10$</td></tr>
    <tr><td>Beam or ribbed slab</td><td class="num">$L/16$</td><td class="num">$L/18.5$</td><td class="num">$L/21$</td><td class="num">$L/8$</td></tr>
  </tbody>
</table></div>
<ul class="kp">
  <li>If $f_y \ne 415$ MPa: multiply by $(0.4 + f_y/700)$.</li>
  <li>Lightweight concrete (1500 to 2000 kg/m³): multiply by $(1.65 - 0.0005\,w_c) \ge 1.09$.</li>
</ul>
<h3>Effective moment of inertia</h3>
<div class="formula">$$I_e = \left(\frac{M_{cr}}{M_a}\right)^3 I_g + \left[1 - \left(\frac{M_{cr}}{M_a}\right)^3\right] I_{cr} \le I_g$$</div>
<div class="formula">$$M_{cr} = \frac{f_r I_g}{y_t}\qquad f_r = 0.7\sqrt{f'_c}$$</div>
<ul class="kp">
  <li>Lightweight concrete: use $1.8f_{ct}$ in place of $\sqrt{f'_c}$ (at most $\sqrt{f'_c}$), or multiply $f_r$ by 0.75 (all-lightweight) or 0.85 (sand-lightweight).</li>
  <li>Continuous members: average $I_e$ of the positive and negative sections. Prismatic members: use midspan (cantilever: at the support).</li>
</ul>
<h3>Long-term deflection</h3>
<div class="formula">$$\lambda = \frac{\xi}{1 + 50\rho'}\qquad \xi = 1.0\ (3\text{ mo}),\ 1.2\ (6\text{ mo}),\ 1.4\ (12\text{ mo}),\ 2.0\ (\ge 5\text{ yr})$$</div>
<p>Extra long-term deflection $= \lambda \times$ immediate deflection from sustained load.</p>
<h3>Deflection limits</h3>
<div class="table-wrap"><table>
  <thead><tr><th>Condition</th><th class="num">Limit</th></tr></thead>
  <tbody>
    <tr><td>Flat roof, no damageable elements, live load</td><td class="num">$L/180$</td></tr>
    <tr><td>Floor, no damageable elements, live load</td><td class="num">$L/360$</td></tr>
    <tr><td>Supports damageable elements</td><td class="num">$L/480$</td></tr>
    <tr><td>Supports non-damageable elements</td><td class="num">$L/240$</td></tr>
  </tbody>
</table></div>
<p>The last two limits apply to deflection that occurs after the elements are attached.</p>
`
        },
        {
          id: "ch2-coeff",
          title: "Moment coefficients for continuous beams and slabs",
          pages: "p.52-74",
          html: String.raw`
<p>Use these only when all of the following are true: at least 2 spans, adjacent spans differ by at most 20%, uniform load, live load at most 3 times dead load, and prismatic members.</p>
<div class="formula">$$M = \frac{w_u L_n^2}{k}$$</div>
<p>$L_n$ = clear span. For negative moment at a support, use the average of the two adjacent clear spans.</p>
<div class="table-wrap"><table>
  <thead><tr><th>Location</th><th class="num">$k$</th></tr></thead>
  <tbody>
    <tr><td>Positive, end span: end unrestrained / integral</td><td class="num">11 / 14</td></tr>
    <tr><td>Positive, interior span</td><td class="num">16</td></tr>
    <tr><td>Negative, exterior face of first interior support: 2 spans / more than 2 spans</td><td class="num">9 / 10</td></tr>
    <tr><td>Negative, other interior faces</td><td class="num">11</td></tr>
    <tr><td>Negative, all supports: slab span 3 m or less, or $\sum K_{col}/K_{beam} > 8$</td><td class="num">12</td></tr>
    <tr><td>Negative, exterior support: spandrel beam / column</td><td class="num">24 / 16</td></tr>
  </tbody>
</table></div>
<h3>Shear</h3>
<ul class="kp">
  <li>At the first interior support of an end span: $V = 1.15\,w_u L_n/2$.</li>
  <li>Elsewhere: $V = w_u L_n/2$.</li>
</ul>

<h3>One-way slab (p.74-76)</h3>
<p>A slab is one-way if it is supported on two sides, or if the long-to-short span ratio is 2 or more. Design a 1 m strip.</p>
<ol>
  <li>Choose $h$ from the minimum thickness table.</li>
  <li>Find self weight, then $w_u = (1.4D + 1.7L)\times 1\ \text{m}$.</li>
  <li>Find $M_u$, then $d = h - 20 - d_b/2$.</li>
  <li>Find $R_u$, then $\rho$. If $\rho < \rho_{min}$, use $\rho_{min}$. If $\rho > \rho_{max}$, make the slab deeper.</li>
  <li>Main bars: $s = 1000A_b/A_s$, at most $3h$ and 450 mm.</li>
  <li>Temperature bars: $s = 1000A_b/(\rho_t b h)$, at most $5h$ and 450 mm.</li>
</ol>
<div class="formula">$$\rho_t = 0.0020\ (\text{Grade 275})\qquad \rho_t = 0.0018\ (\text{Grade 415})\qquad \rho_t = \frac{0.0018 \times 400}{f_y}\ (f_y > 415)$$</div>
<p>$\rho_t$ is never less than 0.0014. Spacing of temperature bars is at most $5h$ and 450 mm.</p>
`
        }
      ],
      quiz: [
        {
          q: "For a singly reinforced beam, which expression gives the minimum steel ratio $\\rho_{min}$ (for $f_y = 414$ MPa)?",
          options: ["$1.4/f_y = 0.00338$", "$0.85 f'_c/f_y$", "$0.75\\rho_b$", "$0.0018$"],
          answer: 0,
          explain: "$\\rho_{min} = 1.4/f_y = 1.4/414 = 0.00338$. The $0.75\\rho_b$ expression is $\\rho_{max}$."
        },
        {
          q: "Using the 2001 $\\beta_1$ formula, what is $\\beta_1$ for $f'_c = 35$ MPa?",
          options: ["0.85", "0.8143", "0.65", "0.7500"],
          answer: 1,
          explain: "$\\beta_1 = 0.85 - 0.05(35 - 30)/7 = 0.85 - 0.0357 = 0.8143$."
        },
        {
          q: "A beam with $A_s = 1500$ mm², $b = 300$ mm, $d = 500$ mm, $f'_c = 28$ MPa, $f_y = 414$ MPa. What is $\\phi M_n$ (kN·m)?",
          options: ["127.6", "255.1", "283.5", "319.0"],
          answer: 1,
          explain: "$a = 86.97$ mm, $M_n = 283.5$ kN·m, so $\\phi M_n = 0.90 \\times 283.5 = 255.1$ kN·m."
        },
        {
          q: "Minimum thickness for a simply supported solid one-way slab with span 4 m is:",
          options: ["100 mm", "150 mm", "200 mm", "400 mm"],
          answer: 2,
          explain: "Solid one-way slab, simply supported: $h = L/20 = 4000/20 = 200$ mm (for $f_y = 415$ MPa)."
        }
      ]
    },

    /* ---------------------------------------------------------- */
    {
      id: "ch3",
      num: 3,
      title: "T-Beams and Doubly Reinforced Beams",
      pages: "p.87-111",
      sections: [
        {
          id: "ch3-steel-yield",
          title: "Steel yielding check",
          pages: "p.87-90",
          html: String.raw`
<p>Let $c$ be the depth to the neutral axis and $d$ the effective depth.</p>
<div class="formula">$$f_s = \frac{600(d - c)}{c}$$</div>
<ul class="kp">
  <li>Grade 415 steel yields if $c/d < 0.59$.</li>
  <li>Grade 276 steel yields if $c/d < 0.70$.</li>
</ul>
`
        },
        {
          id: "ch3-flange",
          title: "Effective flange width",
          pages: "p.87-95",
          html: String.raw`
<p>Use the smallest of these values for $b_f$:</p>
<p><strong>Interior T-beam</strong></p>
<ul class="kp">
  <li>$L/4$</li>
  <li>$b_w + 16t$</li>
  <li>$b_w + S_1/2 + S_2/2$ (equals the center-to-center spacing when symmetric)</li>
</ul>
<p><strong>Edge T-beam (slab on one side only)</strong></p>
<ul class="kp">
  <li>$b_w + L/12$</li>
  <li>$b_w + 6t$</li>
  <li>$b_w + S_3/2$</li>
</ul>
<p><strong>Isolated T-beam:</strong> $t \ge b_w/2$ and $b_f \le 4b_w$.</p>
<p>$S$ = clear distance to the next web.</p>
<div class="note tip"><span class="note-tag">Tip</span>For a flange in tension (negative moment): treat the section as rectangular with width $b_w$. Spread bars over the smaller of $b_f$ or $L/10$. Put extra bars outside that width. $\rho_{min}$ uses $b_w$.</div>
<p>Slab bars parallel to the beam: provide transverse top steel as a cantilever for the overhang, with spacing at most $5t$ and 450 mm.</p>
`
        },
        {
          id: "ch3-tdesign",
          title: "Design and analysis of T-beams",
          pages: "p.95-108",
          html: String.raw`
<h3>Design, steel area unknown</h3>
<div class="formula">$$M_{u1} = \phi\,0.85 f'_c\, b_f\, t\,(d - t/2)$$</div>
<ul class="kp">
  <li>If $M_u \le M_{u1}$ ($a \le t$): $M_u = \phi\,0.85f'_c\,a\,b_f(d - a/2)$. Solve for $a$, then $A_s = \dfrac{0.85 f'_c\, a\, b_f}{f_y}$.</li>
  <li>If $M_u > M_{u1}$: let $z = a - t$. Then $M_u - M_{u1} = \phi\,0.85f'_c\,b_w\,z(d - t - z/2)$. Solve for $z$, then $A_s = \dfrac{0.85 f'_c (b_f t + b_w z)}{f_y}$.</li>
  <li>Check $A_s/(b_w d) \ge \rho_{min}$ and $A_s \le A_{s,max}$.</li>
</ul>
<p>If $a > t$: $A_{sb} = \dfrac{0.85 f'_c[b_f t + (a-t)b_w]}{f_y}$ with $a = \beta_1 \dfrac{600d}{600 + f_y}$, and $A_{s,max} = 0.75A_{sb}$. (If $a \le t$, use $\rho_{max}$ with $b_f$.)</p>
<h3>T-beam analysis (steel area known)</h3>
<p>Compute $A_c = \dfrac{A_s f_y}{0.85 f'_c}$.</p>
<ul class="kp">
  <li>If $A_c \le b_f t$: $a = A_c/b_f$ and $M_u = \phi A_s f_y(d - a/2)$.</li>
  <li>Otherwise: $z = (A_c - b_f t)/b_w$ and $M_u = \phi\,0.85f'_c[b_f t(d - t/2) + b_w z(d - t - z/2)]$.</li>
  <li>Verify that the steel yields.</li>
</ul>

<h3>Doubly reinforced beams</h3>
<div class="formula">$$f'_s = \frac{600(c - d')}{c} \le f_y\qquad A_{s,max} = 0.75\rho_b\, bd + \frac{A'_s f'_s}{f_y}$$</div>
<p><strong>Design:</strong></p>
<ol>
  <li>$A_{s1} = \rho_{max} bd$ and $M_{u1} = M_{u,max}$. Then $M_{u2} = M_u - M_{u1}$.</li>
  <li>$A_{s2} = \dfrac{M_{u2}}{\phi f_y (d - d')}$.</li>
  <li>$a = \dfrac{A_{s1} f_y}{0.85 f'_c b}$, $c = a/\beta_1$, then $f'_s$.</li>
  <li>$A'_s = A_{s2}$ if the compression steel yields, otherwise $A'_s = A_{s2}f_y/f'_s$.</li>
  <li>$A_s = A_{s1} + A_{s2}$.</li>
</ol>
<p><strong>Analysis:</strong> Assume the compression steel yields, so $A_{s2} = A'_s$ and $A_{s1} = A_s - A'_s$. Find $c$. If $f'_s < f_y$, solve $0.85f'_c\beta_1 c\, b + A'_s\dfrac{600(c - d')}{c} = A_s f_y$ for $c$. Then $M_u = \phi[0.85f'_c\, ab(d - a/2) + A'_s f'_s(d - d')]$.</p>
<div class="note warn"><span class="note-tag">Ties</span>Compression bars need ties: at least 10 mm for bars up to 32 mm, and 12 mm for 36 mm bars or bundles. Spacing at most $16d_b$, $48\times$ tie diameter, or the least dimension.</div>

<h3>Deep beams</h3>
<p>Deep beam if $h/L_n > 4/5$ (simple) or $> 2/5$ (continuous). Nonlinear strain distribution and lateral buckling must be considered.</p>
<p>If web depth exceeds 900 mm, provide skin steel on each face over $d/2$ from the tension steel: $A_{sk} \ge 1.016(d - 750)$ mm²/m. Spacing at most $d/6$ or 300 mm. The total on both faces should not exceed half the required flexural steel.</p>
<div class="note warn"><span class="note-tag">Book check</span>The book prints "$d/b$" for the skin-steel spacing limit. The intended limit is $d/6$.</div>
`
        }
      ],
      quiz: [
        {
          q: "For a T-beam with $L = 8000$ mm, $b_w = 300$ mm, $t = 100$ mm, and center-to-center spacing $S = 1800$ mm (interior beam), what is the effective flange width $b_f$?",
          options: ["2000 mm", "1900 mm", "1800 mm", "8000 mm"],
          answer: 2,
          explain: "Candidates: $L/4 = 2000$ mm; $b_w + 16t = 300 + 1600 = 1900$ mm; $b_w + S_1/2 + S_2/2 = 1800$ mm (equals the center-to-center spacing when symmetric). The smallest is 1800 mm."
        },
        {
          q: "For Grade 415 steel, the tension steel yields when the ratio $c/d$ is:",
          options: ["$c/d < 0.59$", "$c/d < 0.70$", "$a/t < 1$", "$d/t > 4$"],
          answer: 0,
          explain: "Grade 415 yields if $c/d < 0.59$. Grade 276 yields if $c/d < 0.70$."
        },
        {
          q: "For a flange in tension (negative moment), how is the section treated?",
          options: ["As a T-section with $b_f$", "As a rectangle of width $b_w$", "As a rectangle of width $b_f$", "As a circle"],
          answer: 1,
          explain: "Flange in tension: treat as rectangular with width $b_w$ at the bottom. Spread bars over the smaller of $b_f$ or $L/10$."
        }
      ]
    },

    /* ---------------------------------------------------------- */
    {
      id: "ch4",
      num: 4,
      title: "Shear, Torsion and Corbels",
      pages: "p.125-155",
      sections: [
        {
          id: "ch4-shear-basics",
          title: "Shear strength and failure modes",
          pages: "p.125-130",
          html: String.raw`
<p>Failure depends on the shear span ratio:</p>
<ul class="kp">
  <li>Diagonal tension: shear span more than 3 to 4 times $d$.</li>
  <li>Shear-compression: shear span from $d$ to $2.5d$.</li>
  <li>Splitting: shear span less than $d$.</li>
</ul>
<div class="formula">$$V_u \le \phi V_n \qquad V_n = V_c + V_s \qquad \phi = 0.85$$</div>
<div class="note warn"><span class="note-tag">Book check</span>The book limits $\sqrt{f'_c} \le 0.7$ (p.129). The usual code limit is $\sqrt{f'_c} \le 8.3$ MPa. Check your edition.</div>

<h3>Concrete contribution $V_c$</h3>
<ul class="kp">
  <li>Simple method: $V_c = \dfrac{\sqrt{f'_c}\,b_w d}{6}$</li>
  <li>Axial compression: multiply by $\left(1 + \dfrac{N_u}{14A_g}\right)$</li>
  <li>Axial tension, simple method: design $V_s$ for all shear. Detailed method: $V_c = \left(1 + \dfrac{0.3N_u}{A_g}\right)\dfrac{\sqrt{f'_c}\,b_w d}{6}$ with $N_u$ negative.</li>
  <li>High torsion, when $T_u > \dfrac{\phi\sqrt{f'_c}}{20}\sum x^2 y$: $V_c = \dfrac{\sqrt{f'_c}}{6}\cdot\dfrac{b_w d}{\sqrt{1 + (2.5C_t T_u/V_u)^2}}$</li>
  <li>Detailed method: $V_c = \left(\sqrt{f'_c} + \dfrac{120\rho_w V_u d}{M_u}\right)\dfrac{b_w d}{7} \le 0.3\sqrt{f'_c}\,b_w d$, with $V_u d/M_u \le 1$.</li>
</ul>

<h3>Steel contribution $V_s$</h3>
<p>Limit: $V_s \le \dfrac{2}{3}\sqrt{f'_c}\,b_w d$, otherwise enlarge the section.</p>
<ul class="kp">
  <li>Vertical stirrups: $V_s = \dfrac{A_v f_y d}{s}$ (U-stirrup: $A_v = 2A_b$; 4 legs: $4A_b$).</li>
  <li>Inclined stirrups: $V_s = \dfrac{A_v f_y(\sin\alpha + \cos\alpha)d}{s}$</li>
  <li>Single bent bar group: $V_s = A_v f_y \sin\alpha \le \dfrac{\sqrt{f'_c}\,b_w d}{4}$</li>
  <li>Stirrup $f_y \le 415$ MPa.</li>
</ul>
<h3>Stirrup spacing</h3>
<ul class="kp">
  <li>At most $d/2$ and 600 mm (prestressed: $3h/4$).</li>
  <li>If $V_s > \dfrac{\sqrt{f'_c}\,b_w d}{3}$: at most $d/4$ and 300 mm.</li>
</ul>
<h3>Minimum shear reinforcement</h3>
<p>$A_v = \dfrac{b_w s}{3f_y}$ where $V_u > \phi V_c/2$. Exempt: slabs, footings, joists, and beams with $h \le \max(250,\ 2.5t_f,\ b_w/2)$.</p>
<h3>Critical section</h3>
<p>Take $d$ from the face of the support (prestressed: $h/2$) when the reaction compresses the end and no point load is within $d$.</p>
<h3>Stirrup design steps</h3>
<ol>
  <li>If $V_u \le \phi V_c/2$: no stirrups.</li>
  <li>If $\phi V_c/2 < V_u \le \phi V_c$: minimum stirrups.</li>
  <li>If $V_u > \phi V_c$: $V_s = V_u/\phi - V_c$, then $s = A_v f_y d/V_s$. Apply the spacing limits. If $s < 25$ mm, use a bigger bar or more legs.</li>
</ol>

<div class="example">
  <div class="ex-title">Worked check (not from book)</div>
  <div class="ex-row"><div class="ex-k">Given</div><div class="ex-v">$f'_c = 25$ MPa, $b_w = 300$ mm, $d = 500$ mm, simple method</div></div>
  <div class="ex-row"><div class="ex-k">Required</div><div class="ex-v">$V_c$ and $\phi V_c$ in kN</div></div>
  <div class="ex-row"><div class="ex-k">Solution</div><div class="ex-v">$V_c = \dfrac{\sqrt{25}(300)(500)}{6} = 125\,000$ N</div></div>
  <div class="ex-row"><div class="ex-k">Answer</div><div class="ex-v">$V_c = 125$ kN, $\phi V_c = 0.85 \times 125 = 106.25$ kN</div></div>
</div>
`
        },
        {
          id: "ch4-torsion",
          title: "Torsion (NSCP 2001)",
          pages: "p.135-150",
          html: String.raw`
<p>Definitions: $A_{cp}$ and $p_{cp}$ = area and perimeter of the outer section. $A_{oh}$ and $p_h$ = area and perimeter of the centerline of the closed stirrup. $A_o = 0.85A_{oh}$. $A_t$ = area of one leg. Use $\theta = 45°$ for non-prestressed and $37.5°$ for prestressed members (at least 40% prestress). Use $\theta$ between 30° and 60°.</p>
<h3>When torsion can be neglected</h3>
<ul class="kp">
  <li>Neglect if $T_u < \dfrac{\phi\sqrt{f'_c}}{12}\cdot\dfrac{A_{cp}^2}{p_{cp}}$ (prestressed: multiply by $\sqrt{1 + 3f_{pc}/\sqrt{f'_c}}$).</li>
  <li>Compatibility torsion may be reduced to $\dfrac{\phi\sqrt{f'_c}}{3}\cdot\dfrac{A_{cp}^2}{p_{cp}}$, with redistribution of moments. Equilibrium torsion must be designed in full.</li>
  <li>Critical section at $d$ (prestressed: $h/2$). Use the face of support if a concentrated torque is inside $d$.</li>
</ul>
<h3>Combined shear and torsion</h3>
<p>Solid section:</p>
<div class="formula">$$\sqrt{\left(\frac{V_u}{b_w d}\right)^2 + \left(\frac{T_u p_h}{1.7A_{oh}^2}\right)^2} \le \phi\left(\frac{V_c}{b_w d} + \frac{2\sqrt{f'_c}}{3}\right)$$</div>
<p>Hollow section: $\dfrac{V_u}{b_w d} + \dfrac{T_u p_h}{1.7A_{oh}^2} \le \phi\left(\frac{V_c}{b_w d} + \frac{2\sqrt{f'_c}}{3}\right)$. If wall thickness $t < A_{oh}/p_h$, replace $T_u/(1.7A_{oh}^2)$ by $T_u/(1.7A_{oh}t)$.</p>
<h3>Torsion strength and steel</h3>
<div class="formula">$$T_u \le \phi T_n \qquad T_n = \frac{2A_o A_t f_{yv}\cot\theta}{s}$$</div>
<div class="formula">$$A_l = \frac{A_t}{s}\,p_h\,\frac{f_{yv}}{f_{yl}}\cot^2\theta$$</div>
<ul class="kp">
  <li>$A_l$ may be reduced in a flexural compression zone by $M_u/(0.9d\,f_{yl})$.</li>
  <li>Minimum: $A_v + 2A_t = \dfrac{b_w s}{3f_{yv}}$ and $A_{l,min} = \dfrac{5\sqrt{f'_c}\,A_{cp}}{12f_{yl}} - \dfrac{A_t}{s}p_h\dfrac{f_{yv}}{f_{yl}}$, with $A_t/s \ge \dfrac{b_w}{6f_{yv}}$.</li>
  <li>Add this steel to the shear and flexural steel. $f_y \le 415$ MPa.</li>
</ul>
<h3>Detailing</h3>
<ul class="kp">
  <li>Closed stirrups with 135° hooks. Spacing at most $p_h/8$ and 300 mm.</li>
  <li>Longitudinal bars in the perimeter: spacing at most 300 mm, one bar at each corner, diameter at least $s/24$ and 10 mm.</li>
  <li>Extend the longitudinal steel $(b_t + d)$ beyond the point where it is needed.</li>
  <li>Hollow section: stirrup centerline to inner face at least $0.5A_{oh}/p_h$.</li>
</ul>
`
        },
        {
          id: "ch4-corbels",
          title: "Brackets and corbels",
          pages: "p.150-155",
          html: String.raw`
<ul class="kp">
  <li>Outer edge depth at least $d/2$ (where $a/d \le 1$).</li>
  <li>Closed ties $A_h$ between $0.5A_s$ and $1.0A_s$, placed within $2d/3$ of the main bars.</li>
  <li>Reinforcement ratio: $\rho = A_s/bd \ge \dfrac{0.04f'_c}{f_y}$.</li>
  <li>Anchor the main bars with a welded cross bar, a horizontal loop, or another positive means.</li>
</ul>
<div class="note warn"><span class="note-tag">Book check</span>The book prints $A_h$ between $0.5A_s$ and $1.0A_s$. The usual code form is $A_h \ge 0.5(A_s - A_n)$. Check your code edition.</div>
<h3>Shear friction (use when $a/d \le 0.5$)</h3>
<div class="formula">$$A_{vf} = \frac{V_u}{\phi f_y \mu}\qquad V_n \le 0.2f'_c A_c \text{ and } 5.5A_c \qquad f_y \le 415\text{ MPa}$$</div>
<table>
  <thead><tr><th>Interface</th><th class="num">$\mu$</th></tr></thead>
  <tbody>
    <tr><td>Monolithic</td><td class="num">$1.4\lambda$</td></tr>
    <tr><td>Roughened</td><td class="num">$1.0\lambda$</td></tr>
    <tr><td>Not roughened</td><td class="num">$0.6\lambda$</td></tr>
    <tr><td>To steel</td><td class="num">$0.7\lambda$</td></tr>
  </tbody>
</table>
<p>$\lambda = 1.0$ for normal weight, 0.85 for sand-lightweight, 0.75 for all-lightweight concrete.</p>
`
        }
      ],
      quiz: [
        {
          q: "Using the simple method, $f'_c = 25$ MPa, $b_w = 300$ mm, $d = 500$ mm. What is $\\phi V_c$ (kN)?",
          options: ["125.0", "106.3", "95.0", "150.0"],
          answer: 1,
          explain: "$V_c = \\sqrt{25}(300)(500)/6 = 125$ kN. $\\phi V_c = 0.85 \\times 125 = 106.25$ kN."
        },
        {
          q: "What is the maximum stirrup spacing when $V_s$ is at most $\\sqrt{f'_c}\\,b_w d/3$?",
          options: ["$d/2$ or 600 mm", "$d/4$ or 300 mm", "$p_h/8$ or 300 mm", "$3h/4$"],
          answer: 0,
          explain: "Normal limit: spacing at most $d/2$ and 600 mm. If $V_s > \\sqrt{f'_c}b_wd/3$, use $d/4$ and 300 mm instead."
        },
        {
          q: "Strength reduction factor φ for shear and torsion (NSCP 2001) is:",
          options: ["0.90", "0.85", "0.75", "0.70"],
          answer: 1,
          explain: "φ = 0.85 for shear and torsion. φ = 0.90 is for flexure, and 0.70 is for a tied column."
        }
      ]
    },

    /* ---------------------------------------------------------- */
    {
      id: "ch5",
      num: 5,
      title: "Development, Hooks and Splices",
      pages: "p.157-173",
      sections: [
        {
          id: "ch5-concept",
          title: "Development length concept",
          pages: "p.157-160",
          html: String.raw`
<div class="formula">$$L_d = \frac{f_y\,d_b}{4u}$$</div>
<p>Development length is at least 300 mm for tension. Hooks develop tension only, not compression.</p>
`
        },
        {
          id: "ch5-methodA",
          title: "Method A (older)",
          pages: "p.160-165",
          html: String.raw`
<p><strong>Tension, $l_{db}$:</strong></p>
<ul class="kp">
  <li>Bars 32 mm or less: $l_{db} = \dfrac{0.02A_b f_y}{\sqrt{f'_c}} \ge 0.06d_b f_y$</li>
  <li>36 mm bars: $l_{db} = \dfrac{25f_y}{\sqrt{f'_c}}$</li>
  <li>Deformed wire: $l_{db} = \dfrac{3d_b f_y}{8\sqrt{f'_c}}$</li>
</ul>
<p><strong>Factors:</strong></p>
<ul class="kp">
  <li>1.0 if cover and ties meet the code minimum, or clear spacing is at least $3d_b$, or cover is at least $2d_b$ with spacing at least $3d_b$ (also for inner-layer slab or wall bars).</li>
  <li>2.0 if cover is at most $d_b$ or spacing is at most $2d_b$.</li>
  <li>1.4 for other cases.</li>
  <li>Multiply by 0.8 if the bar is 32 mm or less, spacing is at least $5d_b$, and side cover is at least $2.5d_b$.</li>
  <li>Top bars: 1.3. Lightweight concrete: 1.3 or $\sqrt{f'_c}/(1.8f_{ct})$.</li>
  <li>Enclosed in spiral or close ties: the book prints 1.8.</li>
  <li>Excess steel: multiply by $A_{s,req}/A_{s,prov}$.</li>
</ul>
<div class="note warn"><span class="note-tag">Book check</span>The spiral or close-tie factor is printed as 1.8. The expected value is 0.75.</div>
<p><strong>Compression, $l_{db}$:</strong> $l_{db} = \dfrac{0.24d_b f_y}{\sqrt{f'_c}} \ge 0.04d_b f_y$, multiplied by $A_{s,req}/A_{s,prov}$, and by 0.75 if spirals or ties are at 100 mm spacing or less.</p>
<div class="note warn"><span class="note-tag">Book check</span>The compression constant is printed as 0.24. Code usually uses 0.044.</div>
`
        },
        {
          id: "ch5-methodB",
          title: "Method B (NSCP 2001)",
          pages: "p.165-170",
          html: String.raw`
<p>Use $\sqrt{f'_c} \le 8.3$ MPa. (The book prints 8.0.)</p>
<div class="table-wrap"><table>
  <thead><tr><th>Case</th><th class="num">Bars 20 mm or less</th><th class="num">Bars 25 mm or more</th></tr></thead>
  <tbody>
    <tr><td>Spacing $\ge d_b$, cover $\ge d_b$, min ties; or spacing $\ge 2d_b$</td><td class="num">$\dfrac{l_d}{d_b} = \dfrac{12f_y\alpha\beta\lambda}{25\sqrt{f'_c}}$</td><td class="num">$\dfrac{l_d}{d_b} = \dfrac{3f_y\alpha\beta\lambda}{5\sqrt{f'_c}}$</td></tr>
    <tr><td>Other</td><td class="num">$\dfrac{l_d}{d_b} = \dfrac{18f_y\alpha\beta\lambda}{25\sqrt{f'_c}}$</td><td class="num">$\dfrac{l_d}{d_b} = \dfrac{9f_y\alpha\beta\lambda}{10\sqrt{f'_c}}$</td></tr>
  </tbody>
</table></div>
<div class="note warn"><span class="note-tag">Book check</span>The book prints "$d_b$" for the second spacing condition. The intended value is $2d_b$.</div>
<h3>General formula</h3>
<div class="formula">$$\frac{l_d}{d_b} = \frac{9f_y\,\alpha\beta\gamma\lambda}{10\sqrt{f'_c}\,\dfrac{c + K_{tr}}{d_b}}\qquad \frac{c + K_{tr}}{d_b} \le 2.5$$</div>
<ul class="kp">
  <li>$c$ = smaller of: bar center to nearest surface, or half the center-to-center spacing.</li>
  <li>$K_{tr} = \dfrac{A_{tr} f_{yt}}{10sn}$ (may be taken as 0).</li>
  <li>$\alpha$: top bar (more than 300 mm of concrete below) = 1.3.</li>
  <li>$\beta$: epoxy-coated with cover under $3d_b$ or clear spacing under $6d_b$ = 1.5. Other epoxy = 1.2. Uncoated = 1.0. $\alpha\beta \le 1.7$.</li>
  <li>$\gamma$: bars 20 mm or less = 0.8; 25 mm or more = 1.0.</li>
  <li>$\lambda$: lightweight 1.3 (or $\sqrt{f'_c}/(1.8f_{ct}) \ge 1$), normal weight 1.0.</li>
  <li>Excess steel: multiply by $A_{s,req}/A_{s,prov}$.</li>
</ul>
<p><strong>Compression:</strong> $l_{db} = \dfrac{f_y d_b}{4\sqrt{f'_c}}$, at least 200 mm after factors. Factor 0.75 for spirals (at least 10 mm, pitch 100 mm or less) or 12 mm ties at 100 mm or less. Excess steel factor applies.</p>
<p><strong>Bundles:</strong> increase $l_d$ by 20% for 3 bars and 33% for 4 bars.</p>

<div class="example">
  <div class="ex-title">Worked check (not from book)</div>
  <div class="ex-row"><div class="ex-k">Given</div><div class="ex-v">16 mm bar, $f_y = 414$ MPa, $f'_c = 25$ MPa, spacing and cover meet the first case, $\alpha = \beta = \lambda = 1$</div></div>
  <div class="ex-row"><div class="ex-k">Required</div><div class="ex-v">$l_d$ in mm</div></div>
  <div class="ex-row"><div class="ex-k">Solution</div><div class="ex-v">$\dfrac{l_d}{d_b} = \dfrac{12(414)}{25\sqrt{25}} = 39.7$, so $l_d = 39.7 \times 16$</div></div>
  <div class="ex-row"><div class="ex-k">Answer</div><div class="ex-v">$l_d \approx 636$ mm (more than 300 mm, OK)</div></div>
</div>
`
        },
        {
          id: "ch5-cutoffs",
          title: "Flexural bar cut-offs and splices",
          pages: "p.170-173",
          html: String.raw`
<ul class="kp">
  <li>Extend bars past the theoretical cut-off by at least $d$ or $12d_b$ (not at simple supports or cantilever tips). Continuing bars must extend at least $l_d$ past the cut-off points.</li>
  <li>Cut bars in the tension zone only if one of these holds:
    <ul>
      <li>$V_u \le \frac{2}{3}\phi V_n$; or</li>
      <li>extra stirrups $A_v \ge 0.4b_w s/f_y$ over $3d/4$ with $s \le d/(8\beta_b)$; or</li>
      <li>(bars 32 mm or less) continuing $A_s$ is 2 times the required steel and $V_u \le \frac{3}{4}\phi V_n$.</li>
    </ul>
  </li>
  <li>Positive moment bars: at least 1/3 (simple) or 1/4 (continuous) into the support, and at least 150 mm.</li>
  <li>At a simple support or inflection point: $l_d \le \dfrac{M_n}{V_u} + l_a$ (use $1.3M_n/V_u$ if a compressive reaction confines the bar). $l_a$ at a support is measured beyond the center. At an inflection point, $l_a \le \max(d, 12d_b)$. If the check fails, use smaller bars or hooks.</li>
</ul>
`
        }
      ],
      quiz: [
        {
          q: "Using Method B, $f_y = 414$ MPa, $f'_c = 25$ MPa, 16 mm bar, first case with all factors = 1. What is $l_d$ (mm)?",
          options: ["318", "636", "954", "1272"],
          answer: 1,
          explain: "$l_d/d_b = 12(414)/(25\\sqrt{25}) = 39.7$. $l_d = 39.7 \\times 16 = 636$ mm."
        },
        {
          q: "Minimum development length in tension (Method B and Method A) is:",
          options: ["100 mm", "200 mm", "300 mm", "600 mm"],
          answer: 2,
          explain: "Development length in tension is at least 300 mm."
        },
        {
          q: "Hooks in the book are used to develop:",
          options: ["Tension only", "Compression only", "Both tension and compression", "Shear only"],
          answer: 0,
          explain: "Hooks develop tension only, not compression."
        }
      ]
    }
  ]
};
