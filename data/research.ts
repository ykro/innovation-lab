export interface LocalizedText {
  es: string;
  en: string;
}

export interface ResearchLine {
  id: string;
  code: string;
  title: LocalizedText;
  summary: LocalizedText;
  focusAreas: { es: string[]; en: string[] };
  status: LocalizedText;
  links?: { label: LocalizedText; href: string }[];
}

export interface ResearchMember {
  id: string;
  name: string;
  shortName: string;
  role: LocalizedText;
  affiliation: LocalizedText;
  focus: LocalizedText;
  photo: string;
  email: string;
  orcid?: string;
  scholar?: string;
  github?: string;
  linkedin?: string;
}

export interface ResearchArtifact {
  id: string;
  title: string;
  type: LocalizedText;
  status: LocalizedText;
  href?: string;
}

export const researchCopy = {
  eyebrow: {
    es: "Innovation Lab · FISICC · Universidad Galileo",
    en: "Innovation Lab · FISICC · Universidad Galileo",
  },
  title: {
    es: "Líneas de investigación",
    en: "Research Interests",
  },
  subtitle: {
    es: "Investigación científica no comercial y aplicada en interpretabilidad mecanística de modelos de pesos abiertos, educación en ingeniería en la nube en la era de la IA y procesamiento de lenguaje natural para lenguas de bajos recursos.",
    en: "Non-commercial and applied research in mechanistic interpretability of open-weight models, computing education in the AI era, and natural language processing for low-resource languages.",
  },
  wipNote: {
    es: "Esta página está en actualización activa conforme consolidamos nuestros estudios, conjuntos de datos y preprints.",
    en: "This page is actively maintained as we publish new evaluation harnesses, datasets, and preprints.",
  },
  linesHeading: {
    es: "Áreas activas de investigación",
    en: "Active Research Lines",
  },
  peopleHeading: {
    es: "Equipo de investigación",
    en: "Research Team",
  },
  peopleIntro: {
    es: "Docentes e investigadores en formación del Innovation Lab de Universidad Galileo que colaboran en estas líneas.",
    en: "Faculty and student researchers at Universidad Galileo's Innovation Lab collaborating across these tracks.",
  },
  artifactsHeading: {
    es: "Repositorios y preprints",
    en: "Open Artifacts & Preprints",
  },
  focusLabel: {
    es: "Temas clave",
    en: "Key topics",
  },
  openLink: {
    es: "Abrir",
    en: "Open",
  },
};

export const researchLines: ResearchLine[] = [
  {
    id: "platos-key",
    code: "01",
    title: {
      es: "Interpretabilidad mecanística y auditoría de modelos abiertos (Plato's Key)",
      en: "Mechanistic Interpretability & Open-Weight Model Auditing (Plato's Key)",
    },
    summary: {
      es: "Estudiamos cómo se alinean y recuperan representaciones factuales en modelos de lenguaje y visión-lenguaje de pesos abiertos mediante rotaciones ortogonales calibradas sin modificar pesos. Incluye auditoría sin gradientes de machine unlearning (PK-Audit), transferencia cross-modal zero-shot hacia LLMs solo texto y estudios exploratorios cross-lingües entre escrituras.",
      en: "We investigate how factual representations align and transfer across open-weight language and vision-language models via gradient-free orthogonal rotations. Active studies cover gradient-free auditing of LLM unlearning (PK-Audit), zero-shot cross-modal transfer into frozen text-only LLMs, and exploratory cross-lingual key alignment across scripts.",
    },
    focusAreas: {
      es: [
        "Auditoría sin gradientes de machine unlearning (PK-Audit)",
        "Transferencia cross-modal de VLMs a LLMs congelados",
        "Alineación representacional cross-lingüe en modelos abiertos (1B–31B)",
      ],
      en: [
        "Gradient-free LLM unlearning audits (PK-Audit)",
        "Zero-shot cross-modal transfer from VLMs to frozen LLMs",
        "Cross-lingual representational alignment in open-weight checkpoints (1B–31B)",
      ],
    },
    status: {
      es: "Dos preprints en arXiv · preprint en Zenodo",
      en: "Two arXiv preprints · Zenodo preprint",
    },
    links: [
      {
        label: {
          es: "arXiv: PK-Audit (2612.18595)",
          en: "arXiv: PK-Audit (2612.18595)",
        },
        href: "https://arxiv.org/abs/2612.18595",
      },
      {
        label: {
          es: "arXiv: Cross-Modal Transfer (2612.22508)",
          en: "arXiv: Cross-Modal Transfer (2612.22508)",
        },
        href: "https://arxiv.org/abs/2612.22508",
      },
      {
        label: {
          es: "Preprint en Zenodo (DOI)",
          en: "Zenodo preprint (DOI)",
        },
        href: "https://zenodo.org/records/24990727",
      },
      {
        label: {
          es: "Repositorio de resultados (GitHub)",
          en: "Results repository (GitHub)",
        },
        href: "https://github.com/ykro/platos-key-studies",
      },
    ],
  },
  {
    id: "educloud",
    code: "02",
    title: {
      es: "Educación en computación e ingeniería en la nube (EduCloud)",
      en: "Computing Education & Cloud Engineering (EduCloud)",
    },
    summary: {
      es: "Investigación empírica en cursos universitarios de Cloud Computing sobre cómo el uso de scripts generados con IA afecta el aprendizaje operativo, la retención de configuraciones y la brecha entre presentaciones orales, auditorías de repositorios y modelado FinOps en proyectos finales.",
      en: "Empirical studies in undergraduate cloud computing courses examining how AI-generated scripts affect operational mastery, configuration recall, and the divergence between oral demos, repository technical audits, and FinOps cost modeling in student capstones.",
    },
    focusAreas: {
      es: [
        "Laboratorios autocalificados y amnesia de configuración",
        "Auditoría de repositorios frente a presentaciones orales en capstones",
        "Diseño de evaluaciones resistentes al copiado superficial con IA",
      ],
      en: [
        "Auto-graded cloud labs and configuration amnesia",
        "Repository technical audits vs. oral pitches in capstones",
        "Assessment design for authentic engineering mastery in the AI era",
      ],
    },
    status: {
      es: "Estudios multi-cohorte en preparación",
      en: "Multi-cohort manuscripts in preparation",
    },
  },
  {
    id: "tzij",
    code: "03",
    title: {
      es: "Modelos de pesos abiertos para lenguas de bajos recursos (Tzij)",
      en: "Open-Weight Models for Low-Resource Languages (Tzij)",
    },
    summary: {
      es: "Adaptación y evaluación de modelos pequeños de pesos abiertos (como Gemma) combinados con memoria de traducción y glosarios terminológicos para traducción asistida y localización de software en el par K'iche'–español.",
      en: "Adaptation and evaluation of compact open-weight models (such as Gemma) paired with hybrid translation memory and terminology glossaries for K'iche'–Spanish assisted translation and software localization.",
    },
    focusAreas: {
      es: [
        "Fine-tuning y ablaciones con memoria de traducción en K'iche'–español",
        "Fertilidad de tokenizadores y preservación terminológica",
        "Evaluación reproducible frente a modelos frontera y líneas base NMT",
      ],
      en: [
        "Fine-tuning and translation-memory ablations for K'iche'–Spanish",
        "Tokenizer fertility and terminology preservation",
        "Reproducible benchmarking against frontier and NMT baselines",
      ],
    },
    status: {
      es: "Evaluación experimental activa",
      en: "Active experimental evaluation",
    },
  },
];

export const researchMembers: ResearchMember[] = [
  {
    id: "adrian-catalan",
    name: "Adrián Catalán",
    shortName: "Adrián Catalán",
    role: {
      es: "Director e Investigador Principal",
      en: "Director & Principal Investigator",
    },
    affiliation: {
      es: "Innovation Lab · FISICC · Universidad Galileo",
      en: "Innovation Lab · FISICC · Universidad Galileo",
    },
    focus: {
      es: "Interpretabilidad mecanística (Plato's Key), auditoría de LLMs de pesos abiertos, traducción asistida para lenguas indígenas (Tzij) e investigación en educación en la nube (EduCloud).",
      en: "Mechanistic interpretability (Plato's Key), open-weight LLM auditing, low-resource translation (Tzij), and empirical cloud computing education (EduCloud).",
    },
    photo: "/images/staff/adrian.jpeg",
    email: "adriancatalan@galileo.edu",
    orcid: "https://orcid.org/0009-0008-6158-0850",
    scholar: "https://scholar.google.com/citations?hl=en&user=L05dJXAAAAAJ",
    github: "https://github.com/ykro/platos-key-studies",
    linkedin: "https://www.linkedin.com/in/adriancatalan/",
  },
  {
    id: "eduardo-tobar",
    name: "Eduardo Andrés Tobar Hernández",
    shortName: "Andrés Tobar",
    role: {
      es: "Colaborador de Investigación · Cloud y EduCloud",
      en: "Research Collaborator · Cloud & EduCloud",
    },
    affiliation: {
      es: "Estudiante de término de Ingeniería de Sistemas · Universidad Galileo",
      en: "Senior Systems Engineering Student · Universidad Galileo",
    },
    focus: {
      es: "Arquitectura en la nube, soporte e instrumentación de cursos de Cloud Computing (EduCloud) y evaluación técnica de software con IA.",
      en: "Cloud computing architecture, EduCloud course instrumentation and empirical support, and AI-assisted software evaluation.",
    },
    photo: "/images/staff/eduardo-tobar.jpg",
    email: "andres.tobar@galileo.edu",
    linkedin: "https://www.linkedin.com/in/andrés-tobar-90461528b/",
  },
  {
    id: "steven-marroquin",
    name: "Steven Samuel Marroquín González",
    shortName: "Samuel Marroquín",
    role: {
      es: "Colaborador de Investigación · Sistemas e Investigación Aplicada",
      en: "Research Collaborator · Applied Systems & Research",
    },
    affiliation: {
      es: "Estudiante de término de Ingeniería de Sistemas · Universidad Galileo",
      en: "Senior Systems Engineering Student · Universidad Galileo",
    },
    focus: {
      es: "Desarrollo móvil, coordinación de iniciativas de investigación y vinculación técnica del laboratorio en proyectos de software e IA aplicada.",
      en: "Mobile engineering, coordination of applied research initiatives, and technical execution across AI and software studies.",
    },
    photo: "/images/staff/steven-marroquin.png",
    email: "steven.marroquin@galileo.edu",
    linkedin: "https://www.linkedin.com/in/samuel-marroquín-0b1474321/",
  },
];

export const researchArtifacts: ResearchArtifact[] = [
  {
    id: "platos-key-repo",
    title: "platos-key-studies — Evaluation Harnesses & Results",
    type: { es: "Repositorio abierto (GitHub)", en: "Open repository (GitHub)" },
    status: { es: "Público", en: "Public" },
    href: "https://github.com/ykro/platos-key-studies",
  },
  {
    id: "zenodo-cross-lingual",
    title: "One Key, Many Scripts: Cross-Lingual Transfer in Plato's Key",
    type: { es: "Preprint (Zenodo · DOI 10.5281/zenodo.24990727)", en: "Preprint (Zenodo · DOI 10.5281/zenodo.24990727)" },
    status: { es: "Publicado en Zenodo", en: "Published on Zenodo" },
    href: "https://zenodo.org/records/24990727",
  },
  {
    id: "arxiv-borrowing-eyes",
    title: "Borrowing Another Model's Eyes: Zero-Shot Cross-Modal Transfer to Text-Only LLMs",
    type: { es: "Preprint (arXiv:2612.22508)", en: "Preprint (arXiv:2612.22508)" },
    status: { es: "Publicado en arXiv", en: "Published on arXiv" },
    href: "https://arxiv.org/abs/2612.22508",
  },
  {
    id: "arxiv-pk-audit",
    title: "Poisoned Keys or Erased Weights? Gradient-Free Auditing of LLM Unlearning",
    type: { es: "Preprint (arXiv:2612.18595 · cs.LG)", en: "Preprint (arXiv:2612.18595 · cs.LG)" },
    status: { es: "Publicado en arXiv", en: "Published on arXiv" },
    href: "https://arxiv.org/abs/2612.18595",
  },
];
