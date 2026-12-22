// Types for all data structures
export interface Job {
  id: number;
  title: string;
  company: string;
  companyLogo: { uri: string };
  level: string;
  location: string;
  salary: string;
  posted: string;
  description: string;
  technologies: string[];
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
  applicants: number;
  saved: boolean;
}

// Company logos
const companyLogos = {
  techCorp: { uri: 'https://logo.clearbit.com/google.com' },
  webSolutions: { uri: 'https://logo.clearbit.com/microsoft.com' },
  cloudServices: { uri: 'https://logo.clearbit.com/amazon.com' },
  designStudio: { uri: 'https://logo.clearbit.com/figma.com' },
  productInnovations: { uri: 'https://logo.clearbit.com/apple.com' },
  techStartups: { uri: 'https://logo.clearbit.com/facebook.com' }
};

// Jobs data
export const jobs: Job[] = [
  {
    id: 1,
    title: "Desenvolvedor Frontend React - Estágio",
    company: "Google",
    companyLogo: companyLogos.techCorp,
    level: "Estágio",
    location: "Remoto",
    salary: "R$ 1.500,00",
    posted: "2 dias atrás",
    description: "Estágio para desenvolvedores interessados em React e desenvolvimento frontend.",
    technologies: ["JavaScript", "React", "HTML", "CSS"],
    responsibilities: [
      "Desenvolver interfaces de usuário responsivas",
      "Implementar designs fornecidos pela equipe de UX/UI",
      "Participar de code reviews e discussões técnicas",
      "Aprender sobre as melhores práticas de desenvolvimento frontend"
    ],
    requirements: [
      "Conhecimento básico de HTML, CSS e JavaScript",
      "Interesse em aprender React",
      "Cursando ensino superior em áreas relacionadas a TI"
    ],
    benefits: [
      "Vale refeição e alimentação",
      "Plano de saúde",
      "Home office",
      "Horário flexível"
    ],
    applicants: 23,
    saved: false
  },
  {
    id: 2,
    title: "Desenvolvedor Backend Node.js - Júnior",
    company: "Microsoft",
    companyLogo: companyLogos.webSolutions,
    level: "Júnior",
    location: "São Paulo, SP",
    salary: "R$ 4.000,00",
    posted: "1 semana atrás",
    description: "Vaga para desenvolvedores júnior com foco em desenvolvimento backend com Node.js.",
    technologies: ["JavaScript", "NodeJS", "TypeScript"],
    responsibilities: [
      "Desenvolver APIs RESTful",
      "Implementar lógica de negócios no servidor",
      "Trabalhar com bancos de dados SQL e NoSQL",
      "Colaborar com a equipe de frontend para integração"
    ],
    requirements: [
      "Conhecimento em Node.js e Express",
      "Experiência básica com bancos de dados SQL e NoSQL",
      "Graduação em andamento ou concluída em áreas de TI"
    ],
    benefits: [
      "Vale refeição e alimentação",
      "Plano de saúde",
      "Auxílio educação",
      "Gympass"
    ],
    applicants: 42,
    saved: true
  },
  {
    id: 3,
    title: "Desenvolvedor Full Stack - Pleno",
    company: "Amazon",
    companyLogo: companyLogos.cloudServices,
    level: "Pleno",
    location: "Híbrido - São Paulo, SP",
    salary: "R$ 8.000,00",
    posted: "3 dias atrás",
    description: "Vaga para desenvolvedores pleno com habilidades em frontend e backend.",
    technologies: ["JavaScript", "React", "NodeJS", "TypeScript", "AWS"],
    responsibilities: [
      "Desenvolver aplicações web completas",
      "Projetar e implementar arquiteturas escaláveis",
      "Liderar iniciativas técnicas",
      "Mentoriar desenvolvedores júnior"
    ],
    requirements: [
      "Experiência com React e Node.js",
      "Conhecimento em arquitetura de software",
      "Experiência com metodologias ágeis",
      "Pelo menos 2 anos de experiência com desenvolvimento"
    ],
    benefits: [
      "Vale refeição e alimentação",
      "Plano de saúde e odontológico",
      "Participação nos lucros",
      "Horário flexível e home office parcial"
    ],
    applicants: 35,
    saved: false
  },
  {
    id: 4,
    title: "Arquiteto de Software - Sênior",
    company: "Apple",
    companyLogo: companyLogos.productInnovations,
    level: "Sênior",
    location: "São Paulo, SP",
    salary: "R$ 15.000,00",
    posted: "2 semanas atrás",
    description: "Vaga para arquitetos de software com experiência em sistemas distribuídos.",
    technologies: ["Java", "AWS", "Kubernetes", "Docker"],
    responsibilities: [
      "Definir a arquitetura de sistemas da empresa",
      "Liderar equipes de desenvolvimento",
      "Implementar práticas de DevOps e CI/CD",
      "Tomar decisões técnicas estratégicas"
    ],
    requirements: [
      "Experiência de 5+ anos com desenvolvimento de software",
      "Conhecimento profundo em arquiteturas de sistemas",
      "Experiência com AWS ou Azure",
      "Habilidade para liderar times técnicos"
    ],
    benefits: [
      "Vale refeição e alimentação",
      "Plano de saúde premium",
      "Participação nos lucros",
      "Bônus por desempenho"
    ],
    applicants: 19,
    saved: false
  },
  {
    id: 5,
    title: "UX/UI Designer - Júnior",
    company: "Figma",
    companyLogo: companyLogos.designStudio,
    level: "Júnior",
    location: "Remoto",
    salary: "R$ 3.500,00",
    posted: "5 dias atrás",
    description: "Vaga para designers interessados em criar experiências de usuário intuitivas.",
    technologies: ["Figma", "HTML", "CSS"],
    responsibilities: [
      "Criar wireframes e protótipos",
      "Conduzir pesquisas de usuário",
      "Colaborar com desenvolvedores na implementação",
      "Criar design systems para produtos"
    ],
    requirements: [
      "Conhecimento em Figma ou Adobe XD",
      "Noções de princípios de design de interface",
      "Portfolio com projetos pessoais ou acadêmicos"
    ],
    benefits: [
      "Vale refeição e alimentação",
      "Plano de saúde",
      "Horário flexível",
      "Cursos e certificações"
    ],
    applicants: 28,
    saved: true
  },
  {
    id: 6,
    title: "DevOps Engineer - Pleno",
    company: "Facebook",
    companyLogo: companyLogos.techStartups,
    level: "Pleno",
    location: "Híbrido - Rio de Janeiro, RJ",
    salary: "R$ 9.000,00",
    posted: "1 dia atrás",
    description: "Vaga para profissionais de DevOps com experiência em automação e CI/CD.",
    technologies: ["Docker", "Kubernetes", "AWS", "Python"],
    responsibilities: [
      "Configurar e manter pipelines de CI/CD",
      "Gerenciar infraestrutura em nuvem",
      "Implementar práticas de DevSecOps",
      "Automatizar processos de deploy e monitoramento"
    ],
    requirements: [
      "Experiência com Docker e Kubernetes",
      "Conhecimento em ferramentas de CI/CD como Jenkins ou GitLab CI",
      "Experiência com infraestrutura como código (Terraform, Ansible)",
      "Pelo menos 3 anos de experiência na área"
    ],
    benefits: [
      "Vale refeição e alimentação",
      "Plano de saúde",
      "Home office parcial",
      "Ambiente de trabalho descontraído"
    ],
    applicants: 15,
    saved: false
  }
];

// User profile interfaces
export interface Education {
  institution: string;
  degree: string;
  year: string;
}

export interface WorkExperience {
  company: string;
  companyLogo: { uri: string };
  position: string;
  period: string;
  description: string;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  photo: any;
  title: string;
  experience: number;
  skills: string[];
  education: Education[];
  workExperience: WorkExperience[];
  connections: number;
  savedJobs: number[];
  appliedJobs: number[];
  notifications: boolean;
  linkedInConnected: boolean;
  githubConnected: boolean;
}

// Notification interface
export interface Notification {
  id: number;
  type: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
}

// Connection interface
export interface Connection {
  id: number;
  name: string;
  title: string;
  photo: { uri: string };
  company: string;
  mutualConnections: number;
}

// Profile image placeholder (you should replace this with actual implementation)
const profileImage = { uri: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ana' };

// Random people images
const randomPeople = {
  person1: { uri: 'https://randomuser.me/api/portraits/men/32.jpg' },
  person2: { uri: 'https://randomuser.me/api/portraits/women/44.jpg' },
  person3: { uri: 'https://randomuser.me/api/portraits/men/83.jpg' },
  person4: { uri: 'https://randomuser.me/api/portraits/women/29.jpg' },
  person5: { uri: 'https://randomuser.me/api/portraits/men/76.jpg' },
};

// User profile data
export const userProfile: UserProfile = {
  name: "Ana Silva",
  email: "ana.silva@exemplo.com",
  phone: "(11) 98765-4321",
  photo: profileImage,
  title: "Desenvolvedora Frontend",
  experience: 3,
  skills: ["JavaScript", "React", "TypeScript", "CSS", "HTML"],
  education: [
    {
      institution: "Universidade de São Paulo",
      degree: "Bacharelado em Ciência da Computação",
      year: "2018-2022"
    }
  ],
  workExperience: [
    {
      company: "Web Solutions",
      companyLogo: companyLogos.webSolutions,
      position: "Desenvolvedora Frontend",
      period: "Jan 2022 - Atual",
      description: "Desenvolvimento de aplicações web utilizando React e TypeScript."
    },
    {
      company: "Tech Startups",
      companyLogo: companyLogos.techStartups,
      position: "Estagiária de Desenvolvimento",
      period: "Jun 2020 - Dez 2021",
      description: "Desenvolvimento de interfaces com JavaScript e CSS."
    }
  ],
  connections: 153,
  savedJobs: [2, 5],
  appliedJobs: [1, 3],
  notifications: true,
  linkedInConnected: true,
  githubConnected: true
};

// Notifications data
export const notifications: Notification[] = [
  {
    id: 1,
    type: "job",
    title: "Nova vaga compatível",
    message: "Uma nova vaga de Desenvolvedor Frontend foi publicada",
    time: "15min atrás",
    read: false
  },
  {
    id: 2,
    type: "application",
    title: "Atualização de candidatura",
    message: "Sua candidatura para a vaga de Desenvolvedor Full Stack foi visualizada",
    time: "2h atrás",
    read: true
  },
  {
    id: 3,
    type: "connection",
    title: "Nova conexão",
    message: "Carlos Mendes aceitou seu convite de conexão",
    time: "1d atrás",
    read: true
  },
  {
    id: 4,
    type: "job",
    title: "Nova vaga compatível",
    message: "Uma nova vaga de UX/UI Designer foi publicada",
    time: "3d atrás",
    read: true
  }
];

// Connections data
export const connections: Connection[] = [
  {
    id: 1,
    name: "Carlos Mendes",
    title: "Desenvolvedor Backend",
    photo: randomPeople.person1,
    company: "Tech Solutions",
    mutualConnections: 12
  },
  {
    id: 2,
    name: "Mariana Costa",
    title: "UX Designer",
    photo: randomPeople.person2,
    company: "Design Studio",
    mutualConnections: 5
  },
  {
    id: 3,
    name: "Pedro Alves",
    title: "DevOps Engineer",
    photo: randomPeople.person3,
    company: "Cloud Services",
    mutualConnections: 8
  },
  {
    id: 4,
    name: "Juliana Santos",
    title: "Product Manager",
    photo: randomPeople.person4,
    company: "Product Innovations",
    mutualConnections: 3
  }
];

export default jobs;