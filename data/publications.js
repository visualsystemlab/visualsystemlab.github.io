/* Publications shown on the site, newest first.
   To add a paper, copy one block and edit it.
   - img:   thumbnail in img/ (3:2, about 450x300). The full-size version with the same file name goes in img/full/.
   - links: buttons shown on the card, in order. "HTML" is hidden automatically when a doi is given.
   - doi:   adds the DOI button.
   - bib:   the BibTeX entry shown by the BibTeX button.
   - award: optional red tag next to the venue. */
const PUBS = [
  {
    "year": 2026,
    "title": "Adapting Quality Metrics to Tone Mapping",
    "authors": "Kenneth Chen, Dongyeon Kim, Yuta Asano, Alexandre Chapiro, Qi Sun, Rafal Mantiuk",
    "venue": "SIGGRAPH 2026 [Conference]",
    "img": "img/tmometric_highlight.webp",
    "links": [
      {
        "label": "Project Page",
        "url": "https://kenchen10.github.io/projects/tmometric/index.html"
      },
      {
        "label": "HTML",
        "url": "https://dl.acm.org/doi/10.1145/3799902.3811107"
      },
      {
        "label": "Code",
        "url": "https://github.com/NYU-ICL/TM-metric-adaptation"
      },
      {
        "label": "Dataset",
        "url": "https://www.repository.cam.ac.uk/items/2f7c9a2a-ffe5-4d61-92b2-f6cb4928f119"
      }
    ],
    "bib": "@inproceedings{chen2026adapting,\n  author    = {Chen, Kenneth and Kim, Dongyeon and Asano, Yuta and Chapiro, Alexandre and Sun, Qi and Mantiuk, Rafal},\n  title     = {Adapting Quality Metrics to Tone Mapping},\n  booktitle = {ACM SIGGRAPH 2026 Conference Papers},\n  series    = {SIGGRAPH Conference Papers '26},\n  articleno = {181},\n  numpages  = {11},\n  year      = {2026},\n  publisher = {Association for Computing Machinery},\n  doi       = {10.1145/3799902.3811107}\n}",
    "doi": "10.1145/3799902.3811107"
  },
  {
    "year": 2025,
    "title": "Supra-threshold Contrast Perception for Augmented Reality",
    "authors": "Dongyeon Kim, Maliha Ashraf, Alexandre Chapiro, Rafal Mantiuk",
    "venue": "SIGGRAPH Asia 2025 [Conference]",
    "img": "img/ar_contrast.jpg",
    "links": [
      {
        "label": "Project Page",
        "url": "https://www.cl.cam.ac.uk/research/rainbow/projects/ar_contrast/"
      },
      {
        "label": "PDF",
        "url": "https://dongyeon93.github.io/assets/pdf/AR_contrast.pdf"
      },
      {
        "label": "Supp",
        "url": "https://dongyeon93.github.io/assets/pdf/AR_contrast_supp.pdf"
      },
      {
        "label": "Code",
        "url": "https://github.com/gfxdisp/ar_contrast_perception"
      },
      {
        "label": "Video",
        "url": "https://www.youtube.com/watch?v=tPUkpA6VI8c"
      }
    ],
    "bib": "@inproceedings{kim2025supra,\n  author    = {Kim, Dongyeon and Ashraf, Maliha and Chapiro, Alexandre and Mantiuk, Rafal},\n  title     = {Supra-threshold Contrast Perception in Augmented Reality},\n  booktitle = {SIGGRAPH Asia 2025 Conference Papers},\n  series    = {SA Conference Papers '25},\n  articleno = {68},\n  numpages  = {11},\n  year      = {2025},\n  publisher = {Association for Computing Machinery},\n  doi       = {10.1145/3757377.3763824}\n}",
    "doi": "10.1145/3757377.3763824"
  },
  {
    "year": 2024,
    "title": "AR-DAVID: Augmented Reality Display Artifact Video Dataset",
    "authors": "Alexandre Chapiro, Dongyeon Kim†, Yuta Asano, Rafal Mantiuk",
    "venue": "SIGGRAPH Asia 2024 [Journal]",
    "award": "Best Paper Award Honorable Mention",
    "img": "img/ardavid.jpg",
    "links": [
      {
        "label": "Project Page",
        "url": "https://www.cl.cam.ac.uk/research/rainbow/projects/ardavid/"
      },
      {
        "label": "HTML",
        "url": "https://dl.acm.org/doi/abs/10.1145/3687969"
      },
      {
        "label": "PDF",
        "url": "https://dongyeon93.github.io/assets/pdf/AR_DAVID.pdf"
      },
      {
        "label": "Code",
        "url": "https://github.com/gfxdisp/AR-DAVID"
      },
      {
        "label": "Dataset",
        "url": "https://www.repository.cam.ac.uk/items/0b877557-9cde-49f1-a667-e88946573ee1"
      },
      {
        "label": "Video",
        "url": "https://www.youtube.com/watch?v=DUCRmwqt-PE"
      },
      {
        "label": "Award",
        "url": "https://dongyeon93.github.io/assets/video/ardavid.mp4"
      }
    ],
    "bib": "@article{chapiro2024ardavid,\n  author    = {Chapiro, Alexandre and Kim, Dongyeon and Asano, Yuta and Mantiuk, Rafal},\n  title     = {AR-DAVID: Augmented Reality Display Artifact Video Dataset},\n  journal   = {ACM Transactions on Graphics},\n  volume    = {43},\n  number    = {6},\n  articleno = {186},\n  numpages  = {11},\n  year      = {2024},\n  publisher = {Association for Computing Machinery},\n  doi       = {10.1145/3687969}\n}",
    "doi": "10.1145/3687969"
  },
  {
    "year": 2024,
    "title": "Full-color time-sequential super multi-view near-eye display with front-lit waveguide illumination",
    "authors": "Dongyeon Kim, Kiseung Bang, Seungjae Lee, Changwon Jang, Gang Li, Wai Sze Tiffany Lam",
    "venue": "Optics Express",
    "img": "img/tslfvr.jpg",
    "links": [
      {
        "label": "HTML",
        "url": "https://opg.optica.org/oe/fulltext.cfm?uri=oe-32-14-23975&id=552252"
      },
      {
        "label": "Supp",
        "url": "pdf/FullColorSMV_supp.pdf"
      }
    ],
    "bib": "@article{kim2024fullcolor,\n  author    = {Kim, Dongyeon and Bang, Kiseung and Lee, Seungjae and Jang, Changwon and Li, Gang and Lam, Wai Sze Tiffany},\n  title     = {Full-color time-sequential super multi-view near-eye display with front-lit waveguide illumination},\n  journal   = {Optics Express},\n  volume    = {32},\n  number    = {14},\n  pages     = {23975--23988},\n  year      = {2024},\n  publisher = {Optica Publishing Group},\n  doi       = {10.1364/OE.523368}\n}",
    "doi": "10.1364/OE.523368"
  },
  {
    "year": 2024,
    "title": "Ultrahigh-fidelity full-color holographic display via color-aware optimization",
    "authors": "Chun Chen, Seung-Woo Nam, Dongyeon Kim, Juhyun Lee, Yoonchan Jeong, Byoungho Lee",
    "venue": "PhotoniX",
    "img": "img/cp_thumbnail.jpg",
    "links": [
      {
        "label": "HTML",
        "url": "https://photonix.springeropen.com/articles/10.1186/s43074-024-00134-7"
      }
    ],
    "bib": "@article{chen2024ultrahigh,\n  author    = {Chen, Chun and Nam, Seung-Woo and Kim, Dongyeon and Lee, Juhyun and Jeong, Yoonchan and Lee, Byoungho},\n  title     = {Ultrahigh-fidelity full-color holographic display via color-aware optimization},\n  journal   = {PhotoniX},\n  volume    = {5},\n  number    = {1},\n  pages     = {20},\n  year      = {2024},\n  publisher = {Springer},\n  doi       = {10.1186/s43074-024-00134-7}\n}",
    "doi": "10.1186/s43074-024-00134-7"
  },
  {
    "year": 2024,
    "title": "Holographic Parallax Improves 3D Perceptual Realism",
    "authors": "Dongyeon Kim*, Seung-Woo Nam*, Suyeon Choi*, Jong-Mo Seo, Gordon Wetzstein, Yoonchan Jeong",
    "venue": "SIGGRAPH 2024 [Journal] & SIGGRAPH Etech",
    "img": "img/hp_teaser.webp",
    "links": [
      {
        "label": "Project Page",
        "url": "https://www.computationalimaging.org/publications/holographic-parallax/"
      },
      {
        "label": "HTML",
        "url": "https://dl.acm.org/doi/10.1145/3658168"
      },
      {
        "label": "Supp",
        "url": "pdf/HolographicParallax_supp.pdf"
      },
      {
        "label": "Code",
        "url": "https://github.com/dongyeon93/holographic-parallax"
      },
      {
        "label": "Video",
        "url": "https://youtu.be/p43MSDOEWWw"
      },
      {
        "label": "Etech",
        "url": "https://dongyeon93.github.io/assets/video/hp_demo.mp4"
      }
    ],
    "bib": "@article{kim2024holographic,\n  author    = {Kim, Dongyeon and Nam, Seung-Woo and Choi, Suyeon and Seo, Jong-Mo and Wetzstein, Gordon and Jeong, Yoonchan},\n  title     = {Holographic Parallax Improves 3D Perceptual Realism},\n  journal   = {ACM Transactions on Graphics},\n  volume    = {43},\n  number    = {4},\n  articleno = {68},\n  numpages  = {13},\n  year      = {2024},\n  publisher = {Association for Computing Machinery},\n  doi       = {10.1145/3658168}\n}",
    "doi": "10.1145/3658168"
  },
  {
    "year": 2023,
    "title": "Perceptual studies on holographic near-eye displays",
    "authors": "Dongyeon Kim",
    "venue": "Ph.D. Thesis (Electrical and Computer Engineering, Seoul National University)",
    "img": "img/hp_apparatus.jpg",
    "links": [
      {
        "label": "HTML",
        "url": "https://s-space.snu.ac.kr/handle/10371/196442"
      },
      {
        "label": "PDF",
        "url": "https://dongyeon93.github.io/assets/pdf/Thesis_kim.pdf"
      }
    ],
    "bib": "@phdthesis{kim2023thesis,\n  author = {Kim, Dongyeon},\n  title  = {Perceptual studies on holographic near-eye displays},\n  school = {Seoul National University},\n  year   = {2023},\n  url    = {https://s-space.snu.ac.kr/handle/10371/196442}\n}"
  },
  {
    "year": 2023,
    "title": "Depolarized Holography with Polarization-multiplexing Metasurface",
    "authors": "Seung-Woo Nam*, Youngjin Kim*, Dongyeon Kim, Yoonchan Jeong",
    "venue": "SIGGRAPH Asia 2023 [Journal]",
    "img": "img/Thumbnail_depolarizedholography.jpg",
    "links": [
      {
        "label": "HTML",
        "url": "https://dl.acm.org/doi/abs/10.1145/3618395"
      },
      {
        "label": "PDF",
        "url": "pdf/DepolarizedHolography.pdf"
      },
      {
        "label": "Supp",
        "url": "https://dongyeon93.github.io/assets/pdf/sup_meta_holography.pdf"
      },
      {
        "label": "Code",
        "url": "https://github.com/nseungwoo/depolarized-holography"
      }
    ],
    "bib": "@article{nam2023depolarized,\n  author    = {Nam, Seung-Woo and Kim, Youngjin and Kim, Dongyeon and Jeong, Yoonchan},\n  title     = {Depolarized Holography with Polarization-multiplexing Metasurface},\n  journal   = {ACM Transactions on Graphics},\n  volume    = {42},\n  number    = {6},\n  articleno = {202},\n  numpages  = {16},\n  year      = {2023},\n  publisher = {Association for Computing Machinery},\n  doi       = {10.1145/3618395}\n}",
    "doi": "10.1145/3618395"
  },
  {
    "year": 2022,
    "title": "Accommodative holography: improving accommodation response for perceptually realistic holographic displays",
    "authors": "Dongyeon Kim*, Seung-Woo Nam*, Byounghyo Lee, Jong-Mo Seo, Byoungho Lee",
    "venue": "SIGGRAPH 2022 [Journal]",
    "img": "img/Thumbnail_accommodativeholography.jpg",
    "links": [
      {
        "label": "HTML",
        "url": "https://dl.acm.org/doi/abs/10.1145/3528223.3530147"
      },
      {
        "label": "PDF",
        "url": "https://dongyeon93.github.io/assets/pdf/AccommodativeHolography.pdf"
      },
      {
        "label": "Supp",
        "url": "https://dongyeon93.github.io/assets/pdf/sup_accommodative_holography.pdf"
      }
    ],
    "bib": "@article{kim2022accommodative,\n  author    = {Kim, Dongyeon and Nam, Seung-Woo and Lee, Byounghyo and Seo, Jong-Mo and Lee, Byoungho},\n  title     = {Accommodative holography: improving accommodation response for perceptually realistic holographic displays},\n  journal   = {ACM Transactions on Graphics},\n  volume    = {41},\n  number    = {4},\n  articleno = {111},\n  numpages  = {15},\n  year      = {2022},\n  publisher = {Association for Computing Machinery},\n  doi       = {10.1145/3528223.3530147}\n}",
    "doi": "10.1145/3528223.3530147"
  },
  {
    "year": 2022,
    "title": "Accelerating a spatially varying aberration correction of holographic displays with low-rank approximation",
    "authors": "Seung-Woo Nam, Dongyeon Kim, Byoungho Lee",
    "venue": "Optics Letters",
    "img": "img/Thumbnail_acceleratingspatiallyvarying.jpg",
    "links": [
      {
        "label": "PDF",
        "url": "https://dongyeon93.github.io/assets/pdf/AcceleratingSpatiallyVarying.pdf"
      }
    ],
    "bib": "@article{nam2022accelerating,\n  author    = {Nam, Seung-Woo and Kim, Dongyeon and Lee, Byoungho},\n  title     = {Accelerating a spatially varying aberration correction of holographic displays with low-rank approximation},\n  journal   = {Optics Letters},\n  volume    = {47},\n  number    = {13},\n  pages     = {3175--3178},\n  year      = {2022},\n  publisher = {Optica Publishing Group},\n  doi       = {10.1364/OL.462955}\n}",
    "doi": "10.1364/OL.462955"
  },
  {
    "year": 2022,
    "title": "Expanding energy envelope in holographic display via mutually coherent multi-directional illumination",
    "authors": "Dukho Lee, Kiseung Bang, Seung-Woo Nam, Byounghyo Lee, Dongyeon Kim, Byoungho Lee",
    "venue": "Scientific Reports",
    "img": "img/Thumbnail_ExpandingEnergyEnvelope.jpg",
    "links": [
      {
        "label": "PDF",
        "url": "https://dongyeon93.github.io/assets/pdf/ExpandingEnergyEnvelope.pdf"
      }
    ],
    "bib": "@article{lee2022expanding,\n  author    = {Lee, Dukho and Bang, Kiseung and Nam, Seung-Woo and Lee, Byounghyo and Kim, Dongyeon and Lee, Byoungho},\n  title     = {Expanding energy envelope in holographic display via mutually coherent multi-directional illumination},\n  journal   = {Scientific Reports},\n  volume    = {12},\n  number    = {1},\n  pages     = {6649},\n  year      = {2022},\n  publisher = {Nature Publishing Group UK London},\n  doi       = {10.1038/s41598-022-10355-0}\n}",
    "doi": "10.1038/s41598-022-10355-0"
  },
  {
    "year": 2022,
    "title": "High-contrast, speckle-free, true 3D holography via binary CGH optimization",
    "authors": "Byounghyo Lee, Dongyeon Kim, Seungjae Lee, Chun Chen, Byoungho Lee",
    "venue": "Scientific Reports",
    "img": "img/BinaryOpt.webp",
    "links": [
      {
        "label": "PDF",
        "url": "https://dongyeon93.github.io/assets/pdf/HighContrastSpeckle.pdf"
      }
    ],
    "bib": "@article{lee2022high,\n  author    = {Lee, Byounghyo and Kim, Dongyeon and Lee, Seungjae and Chen, Chun and Lee, Byoungho},\n  title     = {High-contrast, speckle-free, true 3D holography via binary CGH optimization},\n  journal   = {Scientific Reports},\n  volume    = {12},\n  number    = {1},\n  pages     = {2811},\n  year      = {2022},\n  publisher = {Nature Publishing Group UK London},\n  doi       = {10.1038/s41598-022-06405-2}\n}",
    "doi": "10.1038/s41598-022-06405-2"
  },
  {
    "year": 2022,
    "title": "Off-axis camera-in-the-loop optimization with noise reduction strategy for high-quality hologram generation",
    "authors": "Chun Chen, Dongyeon Kim, Dongheon Yoo, Byounghyo Lee, Byoungho Lee",
    "venue": "Optics Letters",
    "img": "img/OffAxisCITL.webp",
    "links": [
      {
        "label": "PDF",
        "url": "https://dongyeon93.github.io/assets/pdf/OffAxisCITL.pdf"
      }
    ],
    "bib": "@article{chen2022off,\n  author    = {Chen, Chun and Kim, Dongyeon and Yoo, Dongheon and Lee, Byounghyo and Lee, Byoungho},\n  title     = {Off-axis camera-in-the-loop optimization with noise reduction strategy for high-quality hologram generation},\n  journal   = {Optics Letters},\n  volume    = {47},\n  number    = {4},\n  pages     = {790--793},\n  year      = {2022},\n  publisher = {Optica Publishing Group},\n  doi       = {10.1364/OL.447871}\n}",
    "doi": "10.1364/OL.447871"
  },
  {
    "year": 2021,
    "title": "Distortion corrected tomographic near-eye displays using light field optimization",
    "authors": "Siwoo Lee, Seungjae Lee, Dongyeon Kim, Byoungho Lee",
    "venue": "Optics Express",
    "img": "img/DistortionCorrectedTomographic.jpg",
    "links": [
      {
        "label": "PDF",
        "url": "https://dongyeon93.github.io/assets/pdf/DistortionCorrectedTomographic.pdf"
      }
    ],
    "bib": "@article{lee2021distortion,\n  author    = {Lee, Siwoo and Lee, Seungjae and Kim, Dongyeon and Lee, Byoungho},\n  title     = {Distortion corrected tomographic near-eye displays using light field optimization},\n  journal   = {Optics Express},\n  volume    = {29},\n  number    = {17},\n  pages     = {27573--27586},\n  year      = {2021},\n  publisher = {Optica Publishing Group},\n  doi       = {10.1364/OE.435755}\n}",
    "doi": "10.1364/OE.435755"
  },
  {
    "year": 2021,
    "title": "Vision-correcting holographic display: evaluation of aberration correcting hologram",
    "authors": "Dongyeon Kim*, Seung-Woo Nam*, Kiseung Bang, Byounghyo Lee, Seungjae Lee, Youngmo Jeong, Jong-Mo Seo, Byoungho Lee",
    "venue": "Biomedical Optics Express",
    "img": "img/Thumbnail_visioncorrection.jpg",
    "links": [
      {
        "label": "HTML",
        "url": "https://opg.optica.org/boe/viewmedia.cfm?uri=boe-12-8-5179&html=true"
      },
      {
        "label": "PDF",
        "url": "https://dongyeon93.github.io/assets/pdf/VisionCorrectingHolographic.pdf"
      }
    ],
    "bib": "@article{kim2021vision,\n  author    = {Kim, Dongyeon and Nam, Seung-Woo and Bang, Kiseung and Lee, Byounghyo and Lee, Seungjae and Jeong, Youngmo and Seo, Jong-Mo and Lee, Byoungho},\n  title     = {Vision-correcting holographic display: evaluation of aberration correcting hologram},\n  journal   = {Biomedical Optics Express},\n  volume    = {12},\n  number    = {8},\n  pages     = {5179--5195},\n  year      = {2021},\n  publisher = {Optica Publishing Group},\n  doi       = {10.1364/BOE.433919}\n}",
    "doi": "10.1364/BOE.433919"
  },
  {
    "year": 2021,
    "title": "3D printing-based mirrored image component for seamless modular curved-edge displays",
    "authors": "Seunghwan Lee, Chanhyung Yoo, Hyungsoo Yoon, Dongyeon Kim, Geonhee Kim, Byoungho Lee, Yongtaek Hong",
    "venue": "Optics Express",
    "img": "img/Thumbnail_3DPrintingBezel.jpg",
    "links": [],
    "bib": "@article{lee20213d,\n  author    = {Lee, Seunghwan and Yoo, Chanhyung and Yoon, Hyungsoo and Kim, Dongyeon and Kim, Geonhee and Lee, Byoungho and Hong, Yongtaek},\n  title     = {3D printing-based mirrored image component for seamless modular curved-edge displays},\n  journal   = {Optics Express},\n  volume    = {29},\n  number    = {10},\n  pages     = {14745--14756},\n  year      = {2021},\n  publisher = {Optica Publishing Group},\n  doi       = {10.1364/OE.423598}\n}",
    "doi": "10.1364/OE.423598"
  },
  {
    "year": 2020,
    "title": "Light source optimization for partially coherent holographic displays with consideration of speckle contrast, resolution, and depth of field",
    "authors": "Seungjae Lee*, Dongyeon Kim*, Seung-Woo Nam, Byounghyo Lee, Jaebum Cho, Byoungho Lee",
    "venue": "Scientific Reports",
    "img": "img/Thumbnail_lightsourceopt.jpg",
    "links": [
      {
        "label": "HTML",
        "url": "https://www.nature.com/articles/s41598-020-75947-0"
      },
      {
        "label": "PDF",
        "url": "https://dongyeon93.github.io/assets/pdf/LightSourceOpt.pdf"
      }
    ],
    "bib": "@article{lee2020light,\n  author    = {Lee, Seungjae and Kim, Dongyeon and Nam, Seung-Woo and Lee, Byounghyo and Cho, Jaebum and Lee, Byoungho},\n  title     = {Light source optimization for partially coherent holographic displays with consideration of speckle contrast, resolution, and depth of field},\n  journal   = {Scientific Reports},\n  volume    = {10},\n  number    = {1},\n  pages     = {18832},\n  year      = {2020},\n  publisher = {Nature Publishing Group UK London},\n  doi       = {10.1038/s41598-020-75947-0}\n}",
    "doi": "10.1038/s41598-020-75947-0"
  },
  {
    "year": 2020,
    "title": "Aberration-corrected full-color holographic augmented reality near-eye display using a Pancharatnam-Berry phase lens",
    "authors": "Seung-Woo Nam, Seokil Moon, Byounghyo Lee, Dongyeon Kim, Seungjae Lee, Chang-Kun Lee, Byoungho Lee",
    "venue": "Optics Express",
    "img": "img/Thumbnail_AberrationCorrectedFullColor.jpg",
    "links": [
      {
        "label": "PDF",
        "url": "https://dongyeon93.github.io/assets/pdf/AberrationCorrectedFullColor.pdf"
      }
    ],
    "bib": "@article{nam2020aberration,\n  author    = {Nam, Seung-Woo and Moon, Seokil and Lee, Byounghyo and Kim, Dongyeon and Lee, Seungjae and Lee, Chang-Kun and Lee, Byoungho},\n  title     = {Aberration-corrected full-color holographic augmented reality near-eye display using a Pancharatnam-Berry phase lens},\n  journal   = {Optics Express},\n  volume    = {28},\n  number    = {21},\n  pages     = {30836--30850},\n  year      = {2020},\n  publisher = {Optica Publishing Group},\n  doi       = {10.1364/OE.405131}\n}",
    "doi": "10.1364/OE.405131"
  },
  {
    "year": 2020,
    "title": "Speckle reduced holographic displays using tomographic synthesis",
    "authors": "Seungjae Lee, Dongyeon Kim, Seung-Woo Nam, Byoungho Lee",
    "venue": "Optics Letters",
    "img": "img/Thumbnail_SpeckleReducedHolographic.jpg",
    "links": [
      {
        "label": "PDF",
        "url": "https://dongyeon93.github.io/assets/pdf/SpeckleReducedHolographic.pdf"
      }
    ],
    "bib": "@article{lee2020speckle,\n  author    = {Lee, Seungjae and Kim, Dongyeon and Nam, Seung-Woo and Lee, Byoungho},\n  title     = {Speckle reduced holographic displays using tomographic synthesis},\n  journal   = {Optics Letters},\n  volume    = {45},\n  number    = {17},\n  pages     = {4686--4689},\n  year      = {2020},\n  publisher = {Optica Publishing Group},\n  doi       = {10.1364/OL.399623}\n}",
    "doi": "10.1364/OL.399623"
  },
  {
    "year": 2019,
    "title": "Tomographic projector: large scale volumetric display with uniform viewing experiences",
    "authors": "Youngjin Jo, Seungjae Lee, Dongheon Yoo, Suyeon Choi, Dongyeon Kim, Byoungho Lee",
    "venue": "SIGGRAPH Asia 2019",
    "img": "img/Thumbnail_TomographicProjector.jpg",
    "links": [
      {
        "label": "PDF",
        "url": "https://dongyeon93.github.io/assets/pdf/TomographicProjector.pdf"
      }
    ],
    "bib": "@article{jo2019tomographic,\n  author    = {Jo, Youngjin and Lee, Seungjae and Yoo, Dongheon and Choi, Suyeon and Kim, Dongyeon and Lee, Byoungho},\n  title     = {Tomographic projector: large scale volumetric display with uniform viewing experiences},\n  journal   = {ACM Transactions on Graphics},\n  volume    = {38},\n  number    = {6},\n  articleno = {215},\n  numpages  = {13},\n  year      = {2019},\n  publisher = {Association for Computing Machinery},\n  doi       = {10.1145/3355089.3356577}\n}",
    "doi": "10.1145/3355089.3356577"
  },
  {
    "year": 2019,
    "title": "Optimal binary representation via non-convex optimization on tomographic displays",
    "authors": "Suyeon Choi, Seungjae Lee, Youngjin Jo, Dongheon Yoo, Dongyeon Kim, Byoungho Lee",
    "venue": "Optics Express",
    "img": "img/OptimalBinary.webp",
    "links": [
      {
        "label": "PDF",
        "url": "https://dongyeon93.github.io/assets/pdf/OptimalBinary.pdf"
      }
    ],
    "bib": "@article{choi2019optimal,\n  author    = {Choi, Suyeon and Lee, Seungjae and Jo, Youngjin and Yoo, Dongheon and Kim, Dongyeon and Lee, Byoungho},\n  title     = {Optimal binary representation via non-convex optimization on tomographic displays},\n  journal   = {Optics Express},\n  volume    = {27},\n  number    = {17},\n  pages     = {24362--24381},\n  year      = {2019},\n  publisher = {Optica Publishing Group},\n  doi       = {10.1364/OE.27.024362}\n}",
    "doi": "10.1364/OE.27.024362"
  },
  {
    "year": 2019,
    "title": "Dual-focal waveguide see-through near-eye display with polarization-dependent lenses",
    "authors": "Chanhyung Yoo, Kiseung Bang, Changwon Jang, Dongyeon Kim, Chang-Kun Lee, Geeyoung Sung, Hong-Seok Lee, Byoungho Lee",
    "venue": "Optics Letters",
    "img": "img/Thumbnail_DualFocalWaveguide.jpg",
    "links": [
      {
        "label": "PDF",
        "url": "https://dongyeon93.github.io/assets/pdf/DualFocalWaveguide.pdf"
      }
    ],
    "bib": "@article{yoo2019dual,\n  author    = {Yoo, Chanhyung and Bang, Kiseung and Jang, Changwon and Kim, Dongyeon and Lee, Chang-Kun and Sung, Geeyoung and Lee, Hong-Seok and Lee, Byoungho},\n  title     = {Dual-focal waveguide see-through near-eye display with polarization-dependent lenses},\n  journal   = {Optics Letters},\n  volume    = {44},\n  number    = {8},\n  pages     = {1920--1923},\n  year      = {2019},\n  publisher = {Optica Publishing Group},\n  doi       = {10.1364/OL.44.001920}\n}",
    "doi": "10.1364/OL.44.001920"
  },
  {
    "year": 2019,
    "title": "Single grating reflective digital holography with double field of view",
    "authors": "Byounghyo Lee, Changwon Jang, Dongyeon Kim, Byoungho Lee",
    "venue": "IEEE Transactions on Industrial Informatics",
    "img": "img/Thumbnail_SingleGrating.jpg",
    "links": [
      {
        "label": "PDF",
        "url": "https://dongyeon93.github.io/assets/pdf/SingleGrating.pdf"
      }
    ],
    "bib": "@article{lee2019single,\n  author    = {Lee, Byounghyo and Jang, Changwon and Kim, Dongyeon and Lee, Byoungho},\n  title     = {Single grating reflective digital holography with double field of view},\n  journal   = {IEEE Transactions on Industrial Informatics},\n  volume    = {15},\n  number    = {11},\n  pages     = {6155--6161},\n  year      = {2019},\n  publisher = {IEEE},\n  doi       = {10.1109/TII.2019.2905646}\n}",
    "doi": "10.1109/TII.2019.2905646"
  },
  {
    "year": 2018,
    "title": "Hybrid multi-layer displays providing accommodation cues",
    "authors": "Dongyeon Kim, Seungjae Lee, Seokil Moon, Jaebum Cho, Youngjin Jo, Byoungho Lee",
    "venue": "Optics Express",
    "img": "img/Thumbnail_hybridlightfield.jpg",
    "links": [
      {
        "label": "HTML",
        "url": "https://opg.optica.org/oe/fulltext.cfm?uri=oe-26-13-17170&id=392645"
      },
      {
        "label": "PDF",
        "url": "https://dongyeon93.github.io/assets/pdf/HybridLightField.pdf"
      }
    ],
    "bib": "@article{kim2018hybrid,\n  author    = {Kim, Dongyeon and Lee, Seungjae and Moon, Seokil and Cho, Jaebum and Jo, Youngjin and Lee, Byoungho},\n  title     = {Hybrid multi-layer displays providing accommodation cues},\n  journal   = {Optics Express},\n  volume    = {26},\n  number    = {13},\n  pages     = {17170--17184},\n  year      = {2018},\n  publisher = {Optica Publishing Group},\n  doi       = {10.1364/OE.26.017170}\n}",
    "doi": "10.1364/OE.26.017170"
  },
  {
    "year": 2017,
    "title": "Foveated retinal optimization for see-through near-eye multi-layer displays",
    "authors": "Seungjae Lee, Jaebum Cho, Byounghyo Lee, Youngjin Jo, Changwon Jang, Dongyeon Kim, Byoungho Lee",
    "venue": "IEEE Access",
    "img": "img/Thumbnail_FoveatedRetinalOpt.jpg",
    "links": [
      {
        "label": "PDF",
        "url": "https://dongyeon93.github.io/assets/pdf/FoveatedRetinalOpt.pdf"
      }
    ],
    "bib": "@article{lee2017foveated,\n  author    = {Lee, Seungjae and Cho, Jaebum and Lee, Byounghyo and Jo, Youngjin and Jang, Changwon and Kim, Dongyeon and Lee, Byoungho},\n  title     = {Foveated retinal optimization for see-through near-eye multi-layer displays},\n  journal   = {IEEE Access},\n  volume    = {6},\n  pages     = {2170--2180},\n  year      = {2017},\n  publisher = {IEEE},\n  doi       = {10.1109/ACCESS.2017.2782219}\n}",
    "doi": "10.1109/ACCESS.2017.2782219"
  }
];

/* Names shown in bold in author lists. Add lab members here. */
const LAB_MEMBERS = ["Dongyeon Kim"]; // names shown in bold in author lists

/* The six papers on the home page, in this order. Each entry is the start of a paper title. */
const HOME = ["Adapting Quality Metrics", "Supra-threshold Contrast", "AR-DAVID", "Holographic Parallax", "Depolarized Holography", "Accommodative holography"];
