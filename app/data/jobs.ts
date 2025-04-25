interface Job {
  id: number;
  title: string;
  company: string;
  level: string;
  location: string;
  salary: string;
  description: string;
  requirements: string[];
}

const jobs: Job[] = [
  {
    id: 1,
    title: "Desenvolvedor Frontend React - Estágio",
    company: "TechCorp",
    level: "Estágio",
    location: "Remoto",
    salary: "R$ 1.500,00",
    description: "Estágio para desenvolvedores interessados em React e desenvolvimento frontend.",
    requirements: [
      "Conhecimento básico de HTML, CSS e JavaScript",
      "Interesse em aprender React",
      "Cursando ensino superior em áreas relacionadas a TI"
    ]
  },
  {
    id: 2,
    title: "Desenvolvedor Backend Node.js - Júnior",
    company: "TechCorp",
    level: "Júnior",
    location: "São Paulo, SP",
    salary: "R$ 4.000,00",
    description: "Vaga para desenvolvedores júnior com foco em desenvolvimento backend com Node.js.",
    requirements: [
      "Conhecimento em Node.js e Express",
      "Experiência básica com bancos de dados SQL e NoSQL",
      "Graduação em andamento ou concluída em áreas de TI"
    ]
  },
  {
    id: 3,
    title: "Desenvolvedor Full Stack - Pleno",
    company: "TechCorp",
    level: "Pleno",
    location: "Híbrido - São Paulo, SP",
    salary: "R$ 8.000,00",
    description: "Vaga para desenvolvedores pleno com habilidades em frontend e backend.",
    requirements: [
      "Experiência com React e Node.js",
      "Conhecimento em arquitetura de software",
      "Experiência com metodologias ágeis",
      "Pelo menos 2 anos de experiência com desenvolvimento"
    ]
  },
  {
    id: 4,
    title: "Arquiteto de Software - Sênior",
    company: "TechCorp",
    level: "Sênior",
    location: "São Paulo, SP",
    salary: "R$ 15.000,00",
    description: "Vaga para arquitetos de software com experiência em sistemas distribuídos.",
    requirements: [
      "Experiência de 5+ anos com desenvolvimento de software",
      "Conhecimento profundo em arquiteturas de sistemas",
      "Experiência com AWS ou Azure",
      "Habilidade para liderar times técnicos"
    ]
  },
  {
    id: 5,
    title: "UX/UI Designer - Júnior",
    company: "TechCorp",
    level: "Júnior",
    location: "Remoto",
    salary: "R$ 3.500,00",
    description: "Vaga para designers interessados em criar experiências de usuário intuitivas.",
    requirements: [
      "Conhecimento em Figma ou Adobe XD",
      "Noções de princípios de design de interface",
      "Portfolio com projetos pessoais ou acadêmicos"
    ]
  },
  {
    id: 6,
    title: "DevOps Engineer - Pleno",
    company: "TechCorp",
    level: "Pleno",
    location: "Híbrido - Rio de Janeiro, RJ",
    salary: "R$ 9.000,00",
    description: "Vaga para profissionais de DevOps com experiência em automação e CI/CD.",
    requirements: [
      "Experiência com Docker e Kubernetes",
      "Conhecimento em ferramentas de CI/CD como Jenkins ou GitLab CI",
      "Experiência com infraestrutura como código (Terraform, Ansible)",
      "Pelo menos 3 anos de experiência na área"
    ]
  }
];

export default jobs;