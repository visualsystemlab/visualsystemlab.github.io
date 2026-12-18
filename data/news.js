/* News shown on the home page, newest first. The first five show; the "More news" button reveals the rest.
   To add an item, copy one block to the top and edit it.
   - date: year and month, written as "2026-12". It is shown as "Dec 2026".
   - text: the news item. Links are written as HTML: <a href="https://...">link text</a>. */
const NEWS = [
  {
    "date": "2026-12",
    "text": "The lab opens at DGIST. Dongyeon joins <a href=\"https://www.dgist.ac.kr/en_eecs/index.do\">DGIST EECS</a> as a tenure-track Assistant Professor."
  },
  {
    "date": "2026-11",
    "text": "Dongyeon joins an <a href=\"https://www.optica.org/\">Optica</a> webinar panel on <a href=\"https://www.optica.org/events/webinar/2026/11_november/advancing_visual_experiences_through_perceptual_graphics_and_metrics/\">advancing visual experiences through perceptual graphics</a>."
  },
  {
    "date": "2026-07",
    "text": "One paper accepted to <a href=\"https://s2026.siggraph.org/\">SIGGRAPH 2026</a>. Invited talks at <a href=\"https://www.displayweek.org/\">SID Display Week 2026</a> and the <a href=\"https://www.osk.or.kr/\">OSK summer annual conference</a>."
  },
  {
    "date": "2025-11",
    "text": "Invited talks at <a href=\"https://www.nvidia.com/en-us/research/\">NVIDIA Research</a>, <a href=\"https://about.meta.com/realitylabs/\">Meta Reality Labs</a>, <a href=\"https://www.magicleap.com/\">Magic Leap</a> and <a href=\"https://www.nyu.edu/\">NYU</a>."
  },
  {
    "date": "2025-09",
    "text": "Dongyeon attends <a href=\"https://www.frontiersinoptics.com/\">Frontiers in Optics + Laser Science</a> in October and <a href=\"https://asia.siggraph.org/2025/\">SIGGRAPH Asia 2025</a> in December."
  },
  {
    "date": "2025-08",
    "text": "One paper accepted to <a href=\"https://asia.siggraph.org/2025/\">SIGGRAPH Asia 2025</a>."
  },
  {
    "date": "2025-08",
    "text": "Invited seminar talks at <a href=\"https://en.snu.ac.kr/\">Seoul National University</a> and <a href=\"https://www.postech.ac.kr/eng/index.do\">POSTECH</a>."
  },
  {
    "date": "2025-08",
    "text": "Dongyeon chairs a session and gives an <a href=\"https://www.imid.or.kr/2025/download/advanceProgram/IMID2025_Advance_Program_Oral_43.pdf\">invited talk</a> at <a href=\"https://www.imid.or.kr/2025/index.asp\">IMID 2025</a> in Busan."
  },
  {
    "date": "2024-12",
    "text": "Our paper receives an Honorable Mention for the Best Paper Award at <a href=\"https://asia.siggraph.org/2024/\">SIGGRAPH Asia 2024</a>."
  },
  {
    "date": "2024-07",
    "text": "One paper accepted to <a href=\"https://asia.siggraph.org/2024/\">SIGGRAPH Asia 2024</a>."
  },
  {
    "date": "2024-06",
    "text": "One paper accepted to <a href=\"https://opg.optica.org/oe/home.cfm\">Optics Express</a>."
  },
  {
    "date": "2024-05",
    "text": "A full-color holographic light field display goes to <a href=\"https://s2024.siggraph.org/program/emerging-technologies/\">Emerging Technologies</a> at <a href=\"https://s2024.siggraph.org/\">SIGGRAPH 2024</a>."
  },
  {
    "date": "2024-05",
    "text": "Dongyeon is awarded the <a href=\"https://www.nrf.re.kr/eng/index\">Sejong Science Fellowship</a>, funded by the Korean government."
  },
  {
    "date": "2024-03",
    "text": "One paper accepted to <a href=\"https://s2024.siggraph.org/\">SIGGRAPH 2024</a>."
  },
  {
    "date": "2024-01",
    "text": "Dongyeon starts as a research associate at the University of Cambridge, UK, from March."
  },
  {
    "date": "2023-08",
    "text": "Two talks, at <a href=\"http://www.imid.or.kr/2023/index.asp\">IMID 2023</a> and <a href=\"http://engnew.osk.or.kr/conference/event/index.php?cfrid=53\">Optics and Photonics Congress 2023</a>."
  },
  {
    "date": "2023-08",
    "text": "One paper accepted to <a href=\"https://asia.siggraph.org/2023/\">SIGGRAPH Asia 2023</a>."
  },
  {
    "date": "2023-06",
    "text": "Dongyeon defends his Ph.D. dissertation, <em>Perceptual studies on holographic near-eye displays</em>."
  },
  {
    "date": "2022-10",
    "text": "Invited talk at <a href=\"https://www.frontiersinoptics.com/home/program/theme-virtual-reality/\">Frontiers in Optics 2022</a>."
  },
  {
    "date": "2022-05",
    "text": "One paper published in <a href=\"https://opg.optica.org/ol/fulltext.cfm?uri=ol-47-13-3175&id=477122\">Optics Letters</a> as an Editor's Pick."
  },
  {
    "date": "2022-03",
    "text": "One paper accepted to <a href=\"https://s2022.siggraph.org/\">SIGGRAPH 2022</a>."
  },
  {
    "date": "2022-02",
    "text": "Our paper on a high-contrast, true 3D holographic display is published in <a href=\"https://www.nature.com/articles/s41598-022-06405-2\">Scientific Reports</a>."
  }
];
