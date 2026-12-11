/* =====================================================================
   SITE DATA — edit this file to update publications and news.
   Everything here is rendered automatically by main.js.
   ===================================================================== */

/* ---------- NEWS (newest first) ---------- */
const NEWS = [
  { date: "Dec 2026", text: "Graduating with an <strong>M.Sc. in Electrical Engineering</strong> from Iowa State University." },
  { date: "Dec 2026", text: "Seeking <strong>Summer 2027 research internships</strong> in foundation models, agentic AI and generative vision." },
  { date: "Nov 2026", text: "Presented a poster on a self-supervised repair framework for defective AFM images at the AI Student Research Symposium, Iowa State University (NSF-supported)." },
  { date: "Sep 2026", text: "Paper on mask-guided inpainting for AFM artifact removal published in <em>Micron</em> (Elsevier)." },
  { date: "Aug 2026", text: "Received the <strong>Research Excellence Award</strong> from Iowa State University." },
  { date: "May 2026", text: "Integrated omics study of cotton fiber published in <em>Current Plant Biology</em>." },
  { date: "Apr 2026", text: "Micro-OD paper on in-context VLM adaptation for few-shot cell detection published in <em>Frontiers in Artificial Intelligence</em>." },
  { date: "Apr 2026", text: "Poster on label-efficient boar sperm morphology classification with VLMs at the 3rd Annual TrAC Day, ISU." },
  { date: "Feb 2026", text: "Poster and co-authored platform talk at the <strong>Biophysical Society 2026</strong> Annual Meeting, San Francisco." },
  { date: "Oct 2025", text: "Poster presentation at the <strong>BMES 2025</strong> Annual Meeting, San Diego." },
  { date: "Jul 2025", text: "First-author paper on LLM-based decision support for AFM defect classification published in <em>IEEE OJIM</em>." },
  { date: "Apr 2025", text: "Two posters at the 2nd Annual TrAC Day, Translational AI Center, ISU." },
  { date: "Aug 2024", text: "Started my Ph.D. in Electrical and Computer Engineering at Iowa State University." }
];

/* ---------- PUBLICATIONS ----------
   group : section heading the paper appears under
   type  : journal | conference | chapter | preprint | book
   thumb : optional image path, e.g. "assets/img/pubs/ojim2025.png"
           (if missing, a styled icon tile is shown)
   links : any of { doi, pdf, code, poster, project, preprint, link }
   ------------------------------------------------------------------ */
const PUB_GROUPS = [
  { id: "afm",     title: "AI for Atomic Force Microscopy",              icon: "fa-microscope" },
  { id: "vlm",     title: "Vision-Language Models & Bio-Imaging",        icon: "fa-eye" },
  { id: "plant",   title: "AI for Plant Science",                        icon: "fa-seedling" },
  { id: "medical", title: "Medical Imaging & Deep Learning",             icon: "fa-brain" },
  { id: "energy",  title: "AI for Energy Systems & Sensing",             icon: "fa-bolt" }
];

const PUBLICATIONS = [
  {
    id: "zhang2026micron", group: "afm", type: "journal", year: 2026,
    title: "AI-Driven Artifact Removal and Image Restoration in Atomic Force Microscopy via Structured Mask-Guided Inpainting",
    authors: ["J. Zhang", "A. Biswas", "J. Rade", "C. Shukla", "J. Ren", "A. Sarkar", "A. Krishnamurthy", "A. Balu"],
    venue: "Micron (Elsevier)", venueShort: "Micron 2026",
    links: { doi: "10.1016/j.micron.2026.104121" },
    summary: "Mask-guided inpainting that restores artifact-affected AFM regions (e.g., tip contamination, probe non-tracking), reducing the need for costly re-imaging."
  },
  {
    id: "biswas2025ojim", group: "afm", type: "journal", year: 2025, firstAuthor: true,
    title: "Conversational LLM-Based Decision Support for Defect Classification in AFM Images",
    authors: ["A. Biswas", "J. Rade", "N. Masud", "M. H. H. Hasib", "A. Balu", "J. Zhang", "S. Sarkar", "A. Krishnamurthy", "J. Ren", "A. Sarkar"],
    venue: "IEEE Open Journal of Instrumentation and Measurement", venueShort: "IEEE OJIM 2025",
    links: { doi: "10.1109/OJIM.2025.3592284" },
    summary: "A two-step framework coupling a deep-learning AFM defect classifier (91.43% accuracy on a newly curated dataset) with an LLM assistant that returns corrective imaging guidance; state-of-the-art LLMs are benchmarked on AFM-specific queries."
  },
  {
    id: "karki2026generative", group: "plant", type: "preprint", year: 2026,
    title: "From Sparse AFM Observations to Probabilistic Macroscale Mechanics: A Generative-Physics Framework for Plant Cell Walls",
    authors: ["S. Karki", "A. Biswas", "N. Masud", "M. H. H. Hasib", "A. Sarkar", "B. Ganapathysubramanian"],
    venue: "Frontiers in Plant Science (under review)", venueShort: "Under review 2026",
    links: {},
    summary: "Stable Diffusion with LoRA synthesizes realistic AFM microfibril images that feed a physics model mapping sparse nanoscale observations to probabilistic macroscale mechanics."
  },
  {
    id: "hasib2026cotton", group: "plant", type: "journal", year: 2026,
    title: "Sewing the Future of Cotton: An Integrated Omics Study Combining Nanomechanics, Transcriptomics, and Phenotypic Traits",
    authors: ["M. H. H. Hasib", "N. Masud", "A. Biswas", "T. Z. Jubery", "C. Stanley", "S. Swaminathan", "C. E. Grover", "J. F. Wendel", "S. Sarkar", "O. A. Zabotina", "A. Sarkar"],
    venue: "Current Plant Biology, vol. 47, 100626", venueShort: "Curr. Plant Biol. 2026",
    volume: "47", pages: "100626",
    links: { doi: "10.1016/j.cpb.2026.100626" },
    summary: "Machine-learning models fuse AFM nanomechanical and transcriptomic features to predict cotton fiber phenotypic traits, with cross-species generalization."
  },
  {
    id: "ganguly2026microod", group: "vlm", type: "journal", year: 2026,
    title: "In-Context Adaptation of VLMs for Few-Shot Cell Detection in Optical Microscopy",
    authors: ["S. Ganguly", "A. Biswas", "J. Rade", "M. H. H. Hasib", "N. Masud", "N. Singla", "A. Dash", "U. Bhattacharjee", "A. Balu", "A. Sarkar", "A. Krishnamurthy", "S. Sarkar"],
    venue: "Frontiers in Artificial Intelligence", venueShort: "Frontiers in AI 2026",
    links: {},
    summary: "Micro-OD: a 252-image benchmark spanning 11 cell types from 4 sources. Eight VLMs are evaluated under zero- and few-shot in-context learning, alongside a hybrid detector + VLM-classifier pipeline."
  },
  {
    id: "park2026sperm", group: "vlm", type: "preprint", year: 2026,
    title: "Extracting Deep Learning-Based Morphology Segmentation Footprint for Boar Sperm Cells",
    authors: ["J. Park", "A. Biswas", "others"],
    venue: "bioRxiv (submitted to IEEE Access)", venueShort: "bioRxiv 2026",
    links: {},
    summary: "Deep-learning segmentation of boar sperm head, midpiece and tail regions as a morphological footprint for downstream classification."
  },
  {
    id: "biswas2023cnnsvm", group: "medical", type: "journal", year: 2023, firstAuthor: true,
    title: "A Hybrid Deep CNN-SVM Approach for Brain Tumor Classification",
    authors: ["A. Biswas", "M. S. Islam"],
    venue: "Journal of Information Systems Engineering and Business Intelligence, vol. 9, no. 1", venueShort: "JISEBI 2023",
    volume: "9", number: "1", pages: "1--15",
    links: { doi: "10.20473/jisebi.9.1.1-15" }
  },
  {
    id: "biswas2023active", group: "medical", type: "chapter", year: 2023, firstAuthor: true,
    title: "Active Learning on Medical Image",
    authors: ["A. Biswas", "M. A. A. Nasim", "M. S. Ali", "I. Hossain", "M. A. Ullah", "S. Talukder"],
    venue: "Data Driven Approaches on Medical Imaging, Springer", venueShort: "Springer 2023",
    links: { doi: "10.1007/978-3-031-47772-0_3" }
  },
  {
    id: "biswas2023gan", group: "medical", type: "chapter", year: 2023, firstAuthor: true,
    title: "Generative Adversarial Networks for Data Augmentation",
    authors: ["A. Biswas", "M. A. A. Nasim", "A. Imran", "A. T. Sejuty", "F. Fairooz", "S. Puppala", "S. Talukder"],
    venue: "Data Driven Approaches on Medical Imaging, Springer", venueShort: "Springer 2023",
    links: { doi: "10.1007/978-3-031-47772-0_8" }
  },
  {
    id: "sarker2023xray", group: "medical", type: "chapter", year: 2023,
    title: "Case Studies on X-Ray Imaging, MRI, and Nuclear Imaging",
    authors: ["S. Sarker", "A. Biswas", "M. A. A. Nasim", "M. S. Ali", "S. Puppala", "S. Talukder"],
    venue: "Data Driven Approaches on Medical Imaging, Springer", venueShort: "Springer 2023",
    links: { doi: "10.1007/978-3-031-47772-0_10" }
  },
  {
    id: "jidney2023automl", group: "medical", type: "chapter", year: 2023,
    title: "AutoML Systems for Medical Imaging",
    authors: ["T. T. Jidney", "A. Biswas", "M. A. A. Nasim", "I. Hossain", "M. J. Alam", "S. Talukder", "M. Hossain", "M. A. Ullah"],
    venue: "Data Driven Approaches on Medical Imaging, Springer", venueShort: "Springer 2023",
    links: { doi: "10.1007/978-3-031-47772-0_5" }
  },
  {
    id: "biswas2021icecit", group: "medical", type: "conference", year: 2021, firstAuthor: true,
    title: "Hybrid CNN-SVM Model for Brain Tumor Classification Utilizing Different Datasets",
    authors: ["A. Biswas", "M. S. Islam"],
    venue: "International Conference on Electronics, Communications and Information Technology (ICECIT), IEEE", venueShort: "IEEE ICECIT 2021",
    links: { doi: "10.1109/ICECIT54077.2021.9641201" }
  },
  {
    id: "biswas2021icrest", group: "medical", type: "conference", year: 2021, firstAuthor: true,
    title: "Brain Tumor Types Classification Using K-means Clustering and ANN Approach",
    authors: ["A. Biswas", "M. S. Islam"],
    venue: "2nd International Conference on Robotics, Electrical and Signal Processing Techniques (ICREST), IEEE", venueShort: "IEEE ICREST 2021",
    links: { doi: "10.1109/ICREST51555.2021.9331115" }
  },
  {
    id: "biswas2021ann", group: "medical", type: "chapter", year: 2021, firstAuthor: true,
    title: "ANN-Based Brain Tumor Classification: Performance Analysis Using K-Means and FCM Clustering with Various Training Functions",
    authors: ["A. Biswas", "M. S. Islam"],
    venue: "Explainable Artificial Intelligence for Smart Cities, Taylor & Francis, pp. 83–102", venueShort: "T&F 2021",
    pages: "83--102",
    links: {}
  },
  {
    id: "biswas2021digit", group: "medical", type: "journal", year: 2021, firstAuthor: true,
    title: "An Efficient CNN Model for Automated Digital Handwritten Digit Classification",
    authors: ["A. Biswas", "M. S. Islam"],
    venue: "Journal of Information Systems Engineering and Business Intelligence, vol. 7, no. 1", venueShort: "JISEBI 2021",
    volume: "7", number: "1", pages: "42--55",
    links: { doi: "10.20473/jisebi.7.1.42-55" }
  },
  {
    id: "biswas2020fcm", group: "medical", type: "conference", year: 2020, firstAuthor: true,
    title: "MRI Brain Tumor Classification Technique Using Fuzzy C-Means Clustering and Artificial Neural Network",
    authors: ["A. Biswas", "M. S. Islam"],
    venue: "International Virtual Conference on Artificial Intelligence for Smart Community, Springer", venueShort: "Springer 2020",
    links: { doi: "10.1007/978-981-16-2183-3_95" }
  },
  {
    id: "biswas2025smartgrid", group: "energy", type: "journal", year: 2025,
    title: "An Extensive and Methodical Review of Smart Grids for Sustainable Energy Management — Addressing Challenges with AI, Renewable Energy Integration and Leading-edge Technologies",
    authors: ["P. Biswas", "A. Rashid", "A. A. Masum", "M. A. Nasim", "A. S. M. A. Ferdous", "K. D. Gupta", "A. Biswas"],
    venue: "IEEE Access", venueShort: "IEEE Access 2025",
    links: { doi: "10.1109/ACCESS.2025.3537651" }
  },
  {
    id: "biswas2024power", group: "energy", type: "journal", year: 2024,
    title: "AI-Driven Approaches for Optimizing Power Consumption: A Comprehensive Survey",
    authors: ["P. Biswas", "A. Rashid", "A. Biswas", "M. A. Nasim", "S. Chakraborty", "K. D. Gupta", "R. George"],
    venue: "Discover Artificial Intelligence (Springer Nature), vol. 4, 116", venueShort: "Discover AI 2024",
    volume: "4", pages: "116",
    links: { doi: "10.1007/s44163-024-00211-7" }
  },
  {
    id: "biswas2020radar", group: "energy", type: "journal", year: 2020, firstAuthor: true,
    title: "Moving Object Detection Using Ultrasonic Radar with Proper Distance, Direction, and Object Shape Analysis",
    authors: ["A. Biswas", "S. Abedin", "M. A. Kabir"],
    venue: "Journal of Information Systems Engineering and Business Intelligence, vol. 6, no. 2", venueShort: "JISEBI 2020",
    volume: "6", number: "2", pages: "99--111",
    links: { doi: "10.20473/jisebi.6.2.99-111" }
  },
  {
    id: "biswas2025book", group: "medical", type: "book", year: 2025, firstAuthor: true,
    title: "Hate-Kolome Machine Learning ebong Neural Network (Bangla & English)",
    authors: ["A. Biswas"],
    venue: "Digital MCQ, M. A. Al Nasim, Ed., 252 pp.", venueShort: "Book 2025",
    links: { link: "https://www.rokomari.com/book/438984/hate-kolome-machine-learning-ebong-neural-network" }
  }
];
