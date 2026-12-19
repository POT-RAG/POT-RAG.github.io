// POT-RAG Project Page Data & Media Configuration

window.POT_RAG_DATA = {
  // Featured above-the-fold Hero Teaser cases (native 832x480 frames from 60s evaluations)
  teaserCases: [
    {
      id: "sf_santorini",
      shortTitle: "Santorini Blue Hour",
      backbone: "Self-Forcing",
      duration: "60s",
      defaultTime: 55,
      prompt: "Aerial view of Santorini during the blue hour, showcasing the stunning architecture of white Cycladic buildings with blue domes. The caldera views are breathtaking, and the lighting creates a beautiful, serene atmosphere with soft, warm hues. Camera slowly descends, capturing the intricate details of the buildings and the vast, tranquil sea below. Medium shot.",
      folder: "assets/qualitative/sf_santorini"
    },
    {
      id: "cf_kimono",
      shortTitle: "Anime Woman on Ship",
      backbone: "Causal-Forcing",
      duration: "60s",
      defaultTime: 55,
      prompt: "Japanese animated film, a young woman stands on a ship, looking back at the camera with a thoughtful expression. She wears a traditional kimono with colorful patterns, her hair tied in a neat bun. The background shows waves and distant mountains, with a blurred horizon. Medium shot, slightly overhead view.",
      folder: "assets/qualitative/cf_kimono"
    },
    {
      id: "ll_rose",
      shortTitle: "Macro Blue Rose",
      backbone: "LongLive",
      duration: "60s",
      defaultTime: 55,
      prompt: "HD close-up of dew glistening on blue rose petals, detailed focus on the texture and shine.",
      folder: "assets/qualitative/ll_rose"
    },
    {
      id: "cf_tvs",
      shortTitle: "Vintage TV Museum",
      backbone: "Causal-Forcing",
      duration: "60s",
      defaultTime: 55,
      prompt: "A rotating camera view inside a large New York museum gallery, showcasing a towering stack of vintage televisions. Each TV displays different programs from the 1950s and 1970s, including sci-fi movies, horror films, news broadcasts, static, and a 1970s sitcom. The background features museum lights and exhibits.",
      folder: "assets/qualitative/cf_tvs"
    }
  ],

  // All 9 multi-backbone 60s qualitative sequences (108 full-resolution 832x480 frames)
  galleryCases: [
    {
      id: "sf_santorini",
      title: "Santorini Blue Hour Aerial",
      backbone: "Self-Forcing",
      backboneKey: "self-forcing",
      prompt: "Aerial view of Santorini during the blue hour, showcasing the stunning architecture of white Cycladic buildings with blue domes. Camera slowly descends, capturing the intricate details of the buildings and the vast, tranquil sea below.",
      folder: "assets/qualitative/sf_santorini"
    },
    {
      id: "cf_kimono",
      title: "Anime Woman on Ship",
      backbone: "Causal-Forcing",
      backboneKey: "causal-forcing",
      prompt: "Japanese animated film, a young woman stands on a ship, looking back at the camera with a thoughtful expression. She wears a traditional kimono with colorful patterns, her hair tied in a neat bun.",
      folder: "assets/qualitative/cf_kimono"
    },
    {
      id: "ll_rose",
      title: "Macro Blue Rose Petals",
      backbone: "LongLive",
      backboneKey: "longlive",
      prompt: "HD close-up of dew glistening on blue rose petals, detailed focus on the texture and shine.",
      folder: "assets/qualitative/ll_rose"
    },
    {
      id: "cf_rabbit",
      title: "Fireplace Rabbit Reading",
      backbone: "Causal-Forcing",
      backboneKey: "causal-forcing",
      prompt: "A cute rabbit wearing glasses sits on a chair, reading a newspaper. The background shows a cozy living room with a fireplace and bookshelves. Soft lighting and warm colors.",
      folder: "assets/qualitative/cf_rabbit"
    },
    {
      id: "ll_gallery",
      title: "Art Gallery Boy with Blocks",
      backbone: "LongLive",
      backboneKey: "longlive",
      prompt: "A little man carrying blocks, walking through an art gallery with a curious expression. The gallery is filled with modern paintings and sculptures, and the blocks he carries are colorful and varied.",
      folder: "assets/qualitative/ll_gallery"
    },
    {
      id: "cf_tvs",
      title: "Vintage TV Stack in NY Museum",
      backbone: "Causal-Forcing",
      backboneKey: "causal-forcing",
      prompt: "A rotating camera view inside a large New York museum gallery, showcasing a towering stack of vintage televisions displaying programs from the 1950s and 1970s. The background features museum lights and exhibits.",
      folder: "assets/qualitative/cf_tvs"
    },
    {
      id: "ll_bakery",
      title: "Stop-Motion Bakery Cat",
      backbone: "LongLive",
      backboneKey: "longlive",
      prompt: "A charming handcrafted paper-and-clay bakery interior, with pastel pink walls, turquoise counter tiles, lilac shelves and warm yellow lamps. One small orange cat wearing a blue apron stands behind the counter.",
      folder: "assets/qualitative/ll_bakery"
    },
    {
      id: "sf_otter",
      title: "Surfing Otter on Turquoise Sea",
      backbone: "Self-Forcing",
      backboneKey: "self-forcing",
      prompt: "An adorable happy otter confidently stands on a surfboard wearing a yellow lifejacket, riding along turquoise tropical waters near lush tropical islands. 3D digital render art style.",
      folder: "assets/qualitative/sf_otter"
    },
    {
      id: "sf_forest",
      title: "Enchanted Forest Creature",
      backbone: "Self-Forcing",
      backboneKey: "self-forcing",
      prompt: "3D animation of a small, round, fluffy creature with big, expressive eyes exploring a vibrant, enchanted forest with glowing flowers, purple trees, and sparkling stream.",
      folder: "assets/qualitative/sf_forest"
    }
  ],

  // Synchronized 3-way video comparisons (Native | + LongLive-RAG | + POT-RAG)
  videoDemos: [
    {
      id: "cf_piano_60s",
      title: "Older Man Playing Piano",
      shortLabel: "Pianist Solo",
      backbone: "Causal-Forcing",
      duration: 60,
      defaultStart: 24,
      nativeLabel: "Causal-Forcing",
      ragLabel: "+ LongLive-RAG",
      oursLabel: "+ POT-RAG (Ours)",
      src: "assets/videos/cf_piano_60s.mp4",
      poster: "assets/videos/cf_piano_60s-poster.webp",
      prompt: "An older man playing the piano with expressive facial movements, lit from the side lighting highlighting his weathered face and hands. His posture is upright, and he leans slightly forward, lost in the music. The background is blurred, focusing on his intense performance. Medium shot, slightly overhead view.",
      breakdown: {
        native: [
          { range: "0:16–0:26", seek: 18, text: "Swirling green artifacts spread across the background wall as facial illumination darkens." },
          { range: "0:27–0:58", seek: 36, text: "Severe under-exposure and green dot noise collapse scene lighting and piano detail." }
        ],
        rag: [
          { range: "0:26–0:44", seek: 32, text: "Bright speckles scatter across the backdrop while a dotted frame forms above the keyboard." },
          { range: "0:45–0:58", seek: 50, text: "Hallucinates a second older man inside the piano lid facing back toward the pianist." }
        ],
        ours: [
          { range: "0:00–0:58", seek: 0, text: "Preserves warm side-lighting, single-subject identity, and natural playing posture continuously with clean backgrounds." }
        ]
      }
    },
    {
      id: "sf_gallery_60s",
      title: "Art Gallery Boy with Blocks",
      shortLabel: "Art Gallery Boy",
      backbone: "Self-Forcing",
      duration: 60,
      defaultStart: 40,
      nativeLabel: "Self-Forcing",
      ragLabel: "+ LongLive-RAG",
      oursLabel: "+ POT-RAG (Ours)",
      src: "assets/videos/sf_gallery_60s.mp4",
      poster: "assets/videos/sf_gallery_60s-poster.webp",
      prompt: "A little man carrying blocks, walking through an art gallery with a curious expression. The gallery is filled with modern paintings and sculptures, and the blocks he carries are colorful and varied. He pauses in front of a large abstract painting, contemplating it thoughtfully. Natural lighting highlights his joyful demeanor. Medium shot, slightly overhead view.",
      breakdown: {
        native: [
          { range: "0:13–0:32", seek: 20, text: "Smooth toy blocks mutate into a tall stack of perforated yellow and purple cubes with holes." },
          { range: "0:33–0:58", seek: 42, text: "Gallery walls blur with harsh over-saturation while the boy stops walking to stare ahead." }
        ],
        rag: [
          { range: "0:30–0:45", seek: 34, text: "Stray flat yellow discs appear on the gallery floor beside the boy." },
          { range: "0:46–0:58", seek: 50, text: "An unprompted adult intrudes from the left holding oversized yellow blocks that cover half the frame." }
        ],
        ours: [
          { range: "0:00–0:58", seek: 0, text: "Preserves the boy, intact red-and-yellow blocks, natural walking posture, and clean gallery artworks throughout." }
        ]
      }
    },
    {
      id: "ll_bigsur_60s",
      title: "Big Sur Coastal Cliffs",
      shortLabel: "Big Sur Cliffs",
      backbone: "LongLive",
      duration: 60,
      defaultStart: 32,
      nativeLabel: "LongLive",
      ragLabel: "+ LongLive-RAG",
      oursLabel: "+ POT-RAG (Ours)",
      src: "assets/videos/ll_bigsur_60s.mp4",
      poster: "assets/videos/ll_bigsur_60s-poster.webp",
      prompt: "Drone view of waves crashing against rugged cliffs along Big Sur's Garay Point beach. Blue waters create white-tipped waves as golden sunset light illuminates the rocky shore. A small island with a lighthouse sits in the distance, and green shrubbery covers the cliff's edge.",
      breakdown: {
        native: [
          { range: "0:16–0:29", seek: 22, text: "Coastal shrubbery smears into unnatural diagonal green streaks along the slope." },
          { range: "0:30–0:58", seek: 44, text: "Hallucinates a multi-lane paved highway bridge with driving cars and streetlights across the cliffs." }
        ],
        rag: [
          { range: "0:40–0:58", seek: 50, text: "Loses the ocean, waves, beach, and lighthouse completely, drifting into a dark blurry patch of overhead bushes." }
        ],
        ours: [
          { range: "0:00–0:58", seek: 0, text: "Sustains rugged sunset cliffs, crashing waves, ocean horizon, coastal greenery, and lighthouse structure across all 60 seconds." }
        ]
      }
    }
  ],

  // VBench-Long exact benchmark results on 128 MovieGenBench prompts (Tables 1 & S2)
  vbench: {
    "30s": {
      caption: "30s generation on 128 MovieGenBench prompts (Table 1). Bold: best; underline: second-best.",
      blocks: [
        {
          backbone: "Self-Forcing",
          rows: [
            { method: "Self-Forcing", ours: false, vals: [["96.21",""],["95.39",""],["98.39",""],["52.03","best"],["56.69",""],["63.31",""],["4.00",""]] },
            { method: "+ ∞-RoPE", ours: false, vals: [["97.32",""],["96.38",""],["98.59",""],["46.82","second"],["56.78",""],["63.93",""],["2.83",""]] },
            { method: "+ Deep Forcing", ours: false, vals: [["97.04",""],["96.02",""],["98.57",""],["38.85",""],["56.44",""],["61.91",""],["4.50",""]] },
            { method: "+ LongLive-RAG", ours: false, vals: [["97.57","second"],["96.56","second"],["98.76","best"],["42.24",""],["57.17","second"],["65.43","second"],["2.17","second"]] },
            { method: "+ POT-RAG (Ours)", ours: true, vals: [["97.83","best"],["96.72","best"],["98.65","second"],["45.37",""],["57.65","best"],["66.70","best"],["1.50","best"]] }
          ]
        },
        {
          backbone: "LongLive",
          rows: [
            { method: "LongLive", ours: false, vals: [["97.35",""],["96.15",""],["98.70",""],["44.74",""],["59.38","best"],["68.15",""],["3.33",""]] },
            { method: "+ ∞-RoPE", ours: false, vals: [["97.27",""],["96.19",""],["98.68",""],["48.18","second"],["58.69",""],["67.99",""],["4.00",""]] },
            { method: "+ Deep Forcing", ours: false, vals: [["97.52",""],["96.43","second"],["98.82","best"],["41.46",""],["59.00",""],["67.61",""],["3.33",""]] },
            { method: "+ LongLive-RAG", ours: false, vals: [["97.53","second"],["96.39",""],["98.77","second"],["44.84",""],["59.24",""],["68.42","second"],["2.50","second"]] },
            { method: "+ POT-RAG (Ours)", ours: true, vals: [["97.70","best"],["96.57","best"],["98.67",""],["50.94","best"],["59.35","second"],["68.83","best"],["1.83","best"]] }
          ]
        },
        {
          backbone: "Causal-Forcing",
          rows: [
            { method: "Causal-Forcing", ours: false, vals: [["94.60",""],["94.68",""],["96.56",""],["73.96",""],["54.58",""],["65.53",""],["4.00",""]] },
            { method: "+ ∞-RoPE", ours: false, vals: [["93.93",""],["94.11",""],["96.21",""],["90.83","best"],["55.42","second"],["68.26",""],["3.17",""]] },
            { method: "+ Deep Forcing", ours: false, vals: [["93.52",""],["93.86",""],["95.84",""],["84.79","second"],["55.03",""],["66.07",""],["4.17",""]] },
            { method: "+ LongLive-RAG", ours: false, vals: [["95.43","second"],["94.79","second"],["97.16","second"],["82.29",""],["57.31","best"],["70.07","best"],["1.92","second"]] },
            { method: "+ POT-RAG (Ours)", ours: true, vals: [["95.99","best"],["95.55","best"],["97.34","best"],["81.30",""],["57.31","best"],["69.34","second"],["1.75","best"]] }
          ]
        }
      ]
    },
    "60s": {
      caption: "60s generation on 128 MovieGenBench prompts (Table 1). Bold: best; underline: second-best.",
      blocks: [
        {
          backbone: "Self-Forcing",
          rows: [
            { method: "Self-Forcing", ours: false, vals: [["95.84",""],["95.27",""],["98.20",""],["51.72","second"],["56.05",""],["62.22",""],["5.17",""]] },
            { method: "+ ∞-RoPE", ours: false, vals: [["97.24",""],["96.24",""],["98.58",""],["46.64",""],["56.09",""],["63.28",""],["4.00",""]] },
            { method: "+ Deep Forcing", ours: false, vals: [["96.08",""],["95.38",""],["98.24",""],["41.44",""],["56.68",""],["60.81",""],["5.17",""]] },
            { method: "+ LongLive-RAG", ours: false, vals: [["97.60",""],["96.51","second"],["98.70","second"],["44.69",""],["57.19","second"],["64.97",""],["2.67",""]] },
            { method: "+ FRAMEMORROW", ours: false, vals: [["97.71","best"],["96.45",""],["98.60",""],["64.56","best"],["57.27","best"],["68.47","best"],["1.67","best"]] },
            { method: "+ POT-RAG (Ours)", ours: true, vals: [["97.66","second"],["96.56","best"],["98.72","best"],["43.93",""],["56.88",""],["66.09","second"],["2.33","second"]] }
          ]
        },
        {
          backbone: "LongLive",
          rows: [
            { method: "LongLive", ours: false, vals: [["97.13",""],["95.89",""],["98.61",""],["44.56",""],["58.17",""],["67.56",""],["4.67",""]] },
            { method: "+ ∞-RoPE", ours: false, vals: [["97.00",""],["95.85",""],["98.53",""],["53.36","best"],["57.48",""],["66.94",""],["5.08",""]] },
            { method: "+ Deep Forcing", ours: false, vals: [["97.17",""],["96.04",""],["98.73","second"],["45.13",""],["57.48",""],["67.27",""],["4.25",""]] },
            { method: "+ LongLive-RAG", ours: false, vals: [["97.32","second"],["96.08",""],["98.62",""],["49.90",""],["58.30","second"],["67.79",""],["3.08",""]] },
            { method: "+ FRAMEMORROW", ours: false, vals: [["97.32","second"],["96.17","second"],["98.75","best"],["50.42",""],["58.75","best"],["67.82","second"],["2.00","second"]] },
            { method: "+ POT-RAG (Ours)", ours: true, vals: [["97.50","best"],["96.43","best"],["98.60",""],["51.33","second"],["58.75","best"],["68.57","best"],["1.92","best"]] }
          ]
        },
        {
          backbone: "Causal-Forcing",
          rows: [
            { method: "Causal-Forcing", ours: false, vals: [["93.52",""],["94.12",""],["95.74",""],["72.32",""],["51.24",""],["62.30",""],["5.83",""]] },
            { method: "+ ∞-RoPE", ours: false, vals: [["93.81",""],["93.78",""],["96.09",""],["92.47","best"],["54.42",""],["67.50",""],["4.17",""]] },
            { method: "+ Deep Forcing", ours: false, vals: [["94.27",""],["94.18",""],["96.62","second"],["78.59",""],["52.12",""],["64.25",""],["4.17",""]] },
            { method: "+ LongLive-RAG", ours: false, vals: [["94.29",""],["94.24",""],["96.48",""],["88.20",""],["54.95",""],["68.16",""],["3.17",""]] },
            { method: "+ FRAMEMORROW", ours: false, vals: [["94.54","second"],["94.28","second"],["96.59",""],["89.74","second"],["56.27","second"],["68.76","second"],["2.17","second"]] },
            { method: "+ POT-RAG (Ours)", ours: true, vals: [["96.03","best"],["95.56","best"],["97.31","best"],["78.67",""],["56.93","best"],["69.59","best"],["1.50","best"]] }
          ]
        }
      ]
    },
    "120s": {
      caption: "120s generation on 128 MovieGenBench prompts (Table S2). Bold: best; underline: second-best.",
      blocks: [
        {
          backbone: "Self-Forcing",
          rows: [
            { method: "Self-Forcing", ours: false, vals: [["96.12",""],["95.32",""],["98.27",""],["43.39",""],["55.64",""],["61.57",""],["4.17",""]] },
            { method: "+ ∞-RoPE", ours: false, vals: [["97.15",""],["96.09",""],["98.55",""],["46.29","best"],["55.11",""],["61.81",""],["3.17",""]] },
            { method: "+ Deep Forcing", ours: false, vals: [["96.92",""],["96.83","best"],["98.97","best"],["15.23",""],["52.84",""],["57.93",""],["3.50",""]] },
            { method: "+ LongLive-RAG", ours: false, vals: [["97.64","best"],["96.40",""],["98.75","second"],["44.10","second"],["56.30","second"],["64.16","second"],["2.00","best"]] },
            { method: "+ POT-RAG (Ours)", ours: true, vals: [["97.58","second"],["96.48","second"],["98.72",""],["43.01",""],["56.66","best"],["65.74","best"],["2.17","second"]] }
          ]
        },
        {
          backbone: "LongLive",
          rows: [
            { method: "LongLive", ours: false, vals: [["96.93",""],["95.64",""],["98.58",""],["47.12",""],["57.90","second"],["66.95","second"],["3.42",""]] },
            { method: "+ ∞-RoPE", ours: false, vals: [["96.81",""],["95.65",""],["98.48",""],["53.59","best"],["56.73",""],["66.19",""],["4.00",""]] },
            { method: "+ Deep Forcing", ours: false, vals: [["97.17",""],["95.72",""],["98.57",""],["46.03",""],["56.98",""],["66.03",""],["4.00",""]] },
            { method: "+ LongLive-RAG", ours: false, vals: [["97.22","second"],["95.88","second"],["98.62","second"],["50.25",""],["57.57",""],["66.95","second"],["2.42","second"]] },
            { method: "+ POT-RAG (Ours)", ours: true, vals: [["97.43","best"],["96.36","best"],["98.63","best"],["51.56","second"],["57.92","best"],["68.26","best"],["1.17","best"]] }
          ]
        },
        {
          backbone: "Causal-Forcing",
          rows: [
            { method: "Causal-Forcing", ours: false, vals: [["92.98",""],["94.66","second"],["95.41",""],["63.79",""],["47.31",""],["58.23",""],["4.33",""]] },
            { method: "+ ∞-RoPE", ours: false, vals: [["93.45",""],["93.56",""],["95.95",""],["93.44","best"],["53.47",""],["66.81",""],["3.00",""]] },
            { method: "+ Deep Forcing", ours: false, vals: [["93.19",""],["94.04",""],["95.60",""],["76.45",""],["46.86",""],["61.58",""],["4.17",""]] },
            { method: "+ LongLive-RAG", ours: false, vals: [["94.38","second"],["94.08",""],["96.56","second"],["90.21","second"],["54.82","second"],["68.23","second"],["2.17","second"]] },
            { method: "+ POT-RAG (Ours)", ours: true, vals: [["95.95","best"],["95.50","best"],["97.31","best"],["79.24",""],["56.38","best"],["69.99","best"],["1.33","best"]] }
          ]
        }
      ]
    }
  },

  // Query aggregation ablation (Table 2 + Table S4)
  ablationAggregation: [
    {
      backbone: "LongLive",
      rows: [
        { method: "Baseline (LongLive-RAG)", ot: false, seq: false, gi: false, ours: false, vals: [["97.53",""],["96.39",""],["98.77","best"],["44.84",""],["59.24",""],["68.42",""],["4.83",""]] },
        { method: "Mean Pooling", ot: false, seq: false, gi: false, ours: false, vals: [["97.61",""],["96.50",""],["98.61",""],["50.61",""],["59.22",""],["68.61",""],["4.83",""]] },
        { method: "Single-Pass OT", ot: true, seq: false, gi: false, ours: false, vals: [["97.68","second"],["96.54",""],["98.66",""],["50.78","second"],["59.31","second"],["68.94",""],["2.67","second"]] },
        { method: "Sequential OT", ot: true, seq: true, gi: false, ours: false, vals: [["97.64",""],["96.52",""],["98.64",""],["50.43",""],["59.26",""],["68.97","second"],["3.83",""]] },
        { method: "Temporal OT", ot: true, seq: false, gi: true, ours: false, vals: [["97.66",""],["96.56","second"],["98.69","second"],["50.55",""],["59.19",""],["69.02","best"],["3.00",""]] },
        { method: "POT-RAG (Full)", ot: true, seq: true, gi: true, ours: true, vals: [["97.70","best"],["96.57","best"],["98.67",""],["50.94","best"],["59.35","best"],["68.83",""],["1.83","best"]] }
      ]
    },
    {
      backbone: "Self-Forcing",
      rows: [
        { method: "Baseline (LongLive-RAG)", ot: false, seq: false, gi: false, ours: false, vals: [["97.57",""],["96.56",""],["98.76","best"],["42.24",""],["57.17",""],["65.43",""],["5.17",""]] },
        { method: "Mean Pooling", ot: false, seq: false, gi: false, ours: false, vals: [["97.69",""],["96.63",""],["98.58",""],["46.12",""],["57.49",""],["66.55",""],["4.00",""]] },
        { method: "Single-Pass OT", ot: true, seq: false, gi: false, ours: false, vals: [["97.62",""],["96.59",""],["98.55",""],["45.78",""],["57.38",""],["66.48",""],["5.00",""]] },
        { method: "Sequential OT", ot: true, seq: true, gi: false, ours: false, vals: [["97.76",""],["96.67",""],["98.61",""],["46.54","second"],["57.56",""],["66.62",""],["3.00",""]] },
        { method: "Temporal OT", ot: true, seq: false, gi: true, ours: false, vals: [["97.81","second"],["96.70","second"],["98.63",""],["46.91","best"],["57.61","second"],["66.67","second"],["2.00","second"]] },
        { method: "POT-RAG (Full)", ot: true, seq: true, gi: true, ours: true, vals: [["97.83","best"],["96.72","best"],["98.65","second"],["45.37",""],["57.65","best"],["66.70","best"],["1.83","best"]] }
      ]
    },
    {
      backbone: "Causal-Forcing",
      rows: [
        { method: "Baseline (LongLive-RAG)", ot: false, seq: false, gi: false, ours: false, vals: [["95.43",""],["94.79",""],["97.16",""],["82.29","best"],["57.31",""],["70.07","best"],["3.92",""]] },
        { method: "Mean Pooling", ot: false, seq: false, gi: false, ours: false, vals: [["95.96",""],["95.51",""],["97.21",""],["80.81",""],["57.23",""],["69.61","second"],["4.17",""]] },
        { method: "Single-Pass OT", ot: true, seq: false, gi: false, ours: false, vals: [["95.91",""],["95.49",""],["97.27",""],["80.87",""],["57.28",""],["69.53",""],["4.17",""]] },
        { method: "Sequential OT", ot: true, seq: true, gi: false, ours: false, vals: [["95.98","second"],["95.54","second"],["97.31","second"],["80.65",""],["57.38","second"],["69.46",""],["3.17",""]] },
        { method: "Temporal OT", ot: true, seq: false, gi: true, ours: false, vals: [["95.94",""],["95.52",""],["97.25",""],["81.43","second"],["57.51","best"],["69.49",""],["3.00","second"]] },
        { method: "POT-RAG (Full)", ot: true, seq: true, gi: true, ours: true, vals: [["95.99","best"],["95.55","best"],["97.34","best"],["81.30",""],["57.31",""],["69.34",""],["2.58","best"]] }
      ]
    }
  ],

  // Segment-wise CLIP ViT-B/32 alignment (30s, 128 prompts)
  clipAlignment: [
    {
      backbone: "LongLive",
      rows: [
        { method: "LongLive-RAG", ours: false, scores: [["33.47",true],["32.91",false],["32.76",true],["32.53",false],["32.35",false],["32.23",false],["32.71",false]] },
        { method: "POT-RAG (Ours)", ours: true, scores: [["33.46",false],["32.98",true],["32.60",false],["32.65",true],["32.71",true],["32.53",true],["32.82",true]] }
      ]
    },
    {
      backbone: "Self-Forcing",
      rows: [
        { method: "LongLive-RAG", ours: false, scores: [["32.85",false],["32.30",false],["31.98",false],["32.06",true],["31.92",false],["31.67",false],["32.13",false]] },
        { method: "POT-RAG (Ours)", ours: true, scores: [["32.86",true],["32.37",true],["32.14",true],["32.05",false],["32.00",true],["31.96",true],["32.23",true]] }
      ]
    },
    {
      backbone: "Causal-Forcing",
      rows: [
        { method: "LongLive-RAG", ours: false, scores: [["33.16",true],["32.26",true],["31.60",false],["31.68",true],["31.57",true],["31.38",false],["31.94",false]] },
        { method: "POT-RAG (Ours)", ours: true, scores: [["33.16",true],["32.26",true],["31.73",true],["31.67",false],["31.57",true],["31.45",true],["31.97",true]] }
      ]
    }
  ],

  // MLLM Exposure Score (Qwen3-VL-8B-Instruct, scale 0-5)
  mllmExposure: [
    { horizon: "30s", items: [
      { backbone: "Causal-Forcing", baseline: 4.60, ours: 4.75 },
      { backbone: "Self-Forcing", baseline: 4.55, ours: 4.60 },
      { backbone: "LongLive", baseline: 4.80, ours: 4.85 }
    ]},
    { horizon: "60s", items: [
      { backbone: "Causal-Forcing", baseline: 3.70, ours: 4.05 },
      { backbone: "Self-Forcing", baseline: 4.60, ours: 4.85 },
      { backbone: "LongLive", baseline: 4.80, ours: 4.80 }
    ]}
  ]
};
