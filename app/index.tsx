import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  TextInput, 
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
  useColorScheme,
  Appearance,
  Image,
  Switch,
  Modal,
  Alert
} from 'react-native';

// Dados simulados
const jobs = [
  {
    id: 1,
    title: "Desenvolvedor Frontend React - Estágio",
    company: "TechCorp",
    companyLogo: "https://via.placeholder.com/50",
    level: "Estágio",
    location: "Remoto",
    salary: "R$ 1.500,00",
    posted: "2 dias atrás",
    description: "Estágio para desenvolvedores interessados em React e desenvolvimento frontend.",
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
    company: "TechCorp",
    companyLogo: "https://via.placeholder.com/50",
    level: "Júnior",
    location: "São Paulo, SP",
    salary: "R$ 4.000,00",
    posted: "1 semana atrás",
    description: "Vaga para desenvolvedores júnior com foco em desenvolvimento backend com Node.js.",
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
    company: "TechCorp",
    companyLogo: "https://via.placeholder.com/50",
    level: "Pleno",
    location: "Híbrido - São Paulo, SP",
    salary: "R$ 8.000,00",
    posted: "3 dias atrás",
    description: "Vaga para desenvolvedores pleno com habilidades em frontend e backend.",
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
    company: "TechCorp",
    companyLogo: "https://via.placeholder.com/50",
    level: "Sênior",
    location: "São Paulo, SP",
    salary: "R$ 15.000,00",
    posted: "2 semanas atrás",
    description: "Vaga para arquitetos de software com experiência em sistemas distribuídos.",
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
    company: "TechCorp",
    companyLogo: "https://via.placeholder.com/50",
    level: "Júnior",
    location: "Remoto",
    salary: "R$ 3.500,00",
    posted: "5 dias atrás",
    description: "Vaga para designers interessados em criar experiências de usuário intuitivas.",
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
    company: "TechCorp",
    companyLogo: "https://via.placeholder.com/50",
    level: "Pleno",
    location: "Híbrido - Rio de Janeiro, RJ",
    salary: "R$ 9.000,00",
    posted: "1 dia atrás",
    description: "Vaga para profissionais de DevOps com experiência em automação e CI/CD.",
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

// Dados simulados de usuário
const userProfile = {
  name: "Ana Silva",
  email: "ana.silva@exemplo.com",
  phone: "(11) 98765-4321",
  photo: "https://via.placeholder.com/100",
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
      position: "Desenvolvedora Frontend",
      period: "Jan 2022 - Atual",
      description: "Desenvolvimento de aplicações web utilizando React e TypeScript."
    },
    {
      company: "Tech Startups",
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

// Dados simulados de notificações
const notifications = [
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
  },
];

// Dados simulados de conexões
const connections = [
  {
    id: 1,
    name: "Carlos Mendes",
    title: "Desenvolvedor Backend",
    photo: "https://via.placeholder.com/50",
    company: "Tech Solutions",
    mutualConnections: 12
  },
  {
    id: 2,
    name: "Mariana Costa",
    title: "UX Designer",
    photo: "https://via.placeholder.com/50",
    company: "Design Studio",
    mutualConnections: 5
  },
  {
    id: 3,
    name: "Pedro Alves",
    title: "DevOps Engineer",
    photo: "https://via.placeholder.com/50",
    company: "Cloud Services",
    mutualConnections: 8
  },
  {
    id: 4,
    name: "Juliana Santos",
    title: "Product Manager",
    photo: "https://via.placeholder.com/50",
    company: "Product Innovations",
    mutualConnections: 3
  },
];

// Tema de cores
const getTheme = (isDark) => {
  return {
    background: isDark ? '#121212' : '#f5f5f5',
    card: isDark ? '#1E1E1E' : '#FFFFFF',
    text: isDark ? '#E1E1E1' : '#333333',
    textSecondary: isDark ? '#AAAAAA' : '#666666',
    textDetail: isDark ? '#BBBBBB' : '#555555',
    textInput: isDark ? '#2A2A2A' : '#FFFFFF',
    primary: isDark ? '#64B5F6' : '#2196F3',
    primaryDark: isDark ? '#1976D2' : '#1565C0',
    filter: isDark ? '#333333' : '#FFFFFF',
    filterActive: isDark ? '#64B5F6' : '#2196F3',
    searchBackground: isDark ? '#2A2A2A' : '#FFFFFF',
    detailsContainer: isDark ? '#2A2A2A' : '#f5f5f5',
    border: isDark ? '#333333' : '#E0E0E0',
    success: isDark ? '#66BB6A' : '#4CAF50',
    notification: isDark ? '#FF7043' : '#FF5722',
    linkedin: '#0077B5',
    github: '#333333',
    shadow: isDark ? '#000000' : '#000000',
    tabBar: isDark ? '#1E1E1E' : '#FFFFFF',
    tabBarActive: isDark ? '#64B5F6' : '#2196F3',
    tabBarInactive: isDark ? '#777777' : '#9E9E9E',
    overlay: isDark ? 'rgba(0,0,0,0.8)' : 'rgba(0,0,0,0.5)',
    unread: isDark ? '#FF5252' : '#F44336',
  };
};

// Componentes
const TabBar = ({ activeTab, setActiveTab, theme }) => {
  const tabs = [
    { id: 'home', label: 'Vagas', icon: '🏠' },
    { id: 'network', label: 'Rede', icon: '👥' },
    { id: 'notifications', label: 'Notificações', icon: '🔔' },
    { id: 'profile', label: 'Perfil', icon: '👤' }
  ];
  
  return (
    <View style={[styles.tabBar, { backgroundColor: theme.tabBar }]}>
      {tabs.map(tab => (
        <TouchableOpacity
          key={tab.id}
          style={[styles.tabItem, activeTab === tab.id && styles.activeTab]}
          onPress={() => setActiveTab(tab.id)}
        >
          <Text style={styles.tabIcon}>{tab.icon}</Text>
          <Text
            style={[
              styles.tabLabel,
              { color: activeTab === tab.id ? theme.tabBarActive : theme.tabBarInactive }
            ]}
          >
            {tab.label}
          </Text>
          {tab.id === 'notifications' && 
            <View style={[styles.notificationBadge, { backgroundColor: theme.unread }]}>
              <Text style={styles.notificationBadgeText}>2</Text>
            </View>
          }
        </TouchableOpacity>
      ))}
    </View>
  );
};

// Componente para cartão de vaga
const JobCard = ({ job, onPress, theme, toggleSaved }) => {
  const getLevelColor = (level) => {
    const baseColors = {
      'Estágio': ['#4CAF50', '#388E3C'], // verde claro, verde escuro
      'Júnior': ['#2196F3', '#1976D2'],  // azul claro, azul escuro
      'Pleno': ['#FF9800', '#F57C00'],   // laranja claro, laranja escuro
      'Sênior': ['#F44336', '#D32F2F'],  // vermelho claro, vermelho escuro
      'default': ['#9E9E9E', '#757575'], // cinza claro, cinza escuro
    };
    
    const colorSet = baseColors[level] || baseColors['default'];
    return theme === 'dark' ? colorSet[1] : colorSet[0];
  };

  return (
    <TouchableOpacity 
      style={[styles.card, { backgroundColor: theme.card }]} 
      onPress={() => onPress(job)}
    >
      <View style={styles.cardHeader}>
        <View style={styles.companyInfo}>
          <Image source={{ uri: job.companyLogo }} style={styles.companyLogo} />
          <View>
            <Text style={[styles.title, { color: theme.text }]}>{job.title}</Text>
            <Text style={[styles.companyName, { color: theme.textSecondary }]}>{job.company}</Text>
          </View>
        </View>
        <TouchableOpacity onPress={() => toggleSaved(job.id)}>
          <Text style={styles.saveIcon}>{job.saved ? '★' : '☆'}</Text>
        </TouchableOpacity>
      </View>
      
      <View style={[styles.cardTagsContainer, { borderColor: theme.border }]}>
        <View style={[styles.levelBadge, { backgroundColor: getLevelColor(job.level) }]}>
          <Text style={styles.levelText}>{job.level}</Text>
        </View>
        <View style={[styles.tag, { backgroundColor: theme.detailsContainer }]}>
          <Text style={[styles.tagText, { color: theme.textDetail }]}>{job.location}</Text>
        </View>
        <View style={[styles.tag, { backgroundColor: theme.detailsContainer }]}>
          <Text style={[styles.tagText, { color: theme.textDetail }]}>{job.salary}</Text>
        </View>
      </View>
      
      <Text style={[styles.description, { color: theme.textSecondary }]} numberOfLines={2}>
        {job.description}
      </Text>
      
      <View style={styles.cardFooter}>
        <Text style={[styles.postedText, { color: theme.textSecondary }]}>
          Publicada {job.posted}
        </Text>
        <Text style={[styles.applicantsText, { color: theme.textSecondary }]}>
          {job.applicants} candidatos
        </Text>
      </View>
    </TouchableOpacity>
  );
};

// Tela de Detalhes da Vaga
const JobDetailScreen = ({ job, onBack, theme, toggleSaved, onApply, isApplied }) => {
  const getLevelColor = (level) => {
    const baseColors = {
      'Estágio': ['#4CAF50', '#388E3C'],
      'Júnior': ['#2196F3', '#1976D2'],
      'Pleno': ['#FF9800', '#F57C00'],
      'Sênior': ['#F44336', '#D32F2F'],
      'default': ['#9E9E9E', '#757575'],
    };
    
    const colorSet = baseColors[level] || baseColors['default'];
    return theme === 'dark' ? colorSet[1] : colorSet[0];
  };
  
  const [showShareModal, setShowShareModal] = useState(false);
  
  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={theme === 'dark' ? "light-content" : "dark-content"} />
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.detailHeader}>
            <TouchableOpacity 
              style={styles.backButton}
              onPress={onBack}
            >
              <Text style={[styles.backButtonText, { color: theme.primary }]}>← Voltar</Text>
            </TouchableOpacity>
            
            <View style={styles.detailActionButtons}>
              <TouchableOpacity onPress={() => toggleSaved(job.id)}>
                <Text style={styles.actionIcon}>{job.saved ? '★' : '☆'}</Text>
              </TouchableOpacity>
              
              <TouchableOpacity onPress={() => setShowShareModal(true)}>
                <Text style={styles.actionIcon}>↗️</Text>
              </TouchableOpacity>
            </View>
          </View>
          
          <View style={styles.companyInfoDetail}>
            <Image source={{ uri: job.companyLogo }} style={styles.companyLogoDetail} />
            <View>
              <Text style={[styles.detailTitle, { color: theme.text }]}>{job.title}</Text>
              <Text style={[styles.companyNameDetail, { color: theme.textSecondary }]}>{job.company}</Text>
              <Text style={[styles.postedTextDetail, { color: theme.textSecondary }]}>Publicada {job.posted} • {job.applicants} candidatos</Text>
            </View>
          </View>
          
          <View style={styles.tagContainer}>
            <View style={[styles.levelBadge, { backgroundColor: getLevelColor(job.level) }]}>
              <Text style={styles.levelText}>{job.level}</Text>
            </View>
            <View style={[styles.tag, { backgroundColor: theme.detailsContainer }]}>
              <Text style={[styles.tagText, { color: theme.textDetail }]}>{job.location}</Text>
            </View>
            <View style={[styles.tag, { backgroundColor: theme.detailsContainer }]}>
              <Text style={[styles.tagText, { color: theme.textDetail }]}>{job.salary}</Text>
            </View>
          </View>
          
          <View style={[styles.section, { borderColor: theme.border }]}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Descrição</Text>
            <Text style={[styles.sectionText, { color: theme.textDetail }]}>{job.description}</Text>
          </View>
          
          <View style={[styles.section, { borderColor: theme.border }]}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Responsabilidades</Text>
            {job.responsibilities.map((resp, index) => (
              <View key={index} style={styles.listItem}>
                <Text style={styles.bulletPoint}>•</Text>
                <Text style={[styles.listItemText, { color: theme.textDetail }]}>{resp}</Text>
              </View>
            ))}
          </View>
          
          <View style={[styles.section, { borderColor: theme.border }]}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Requisitos</Text>
            {job.requirements.map((req, index) => (
              <View key={index} style={styles.listItem}>
                <Text style={styles.bulletPoint}>•</Text>
                <Text style={[styles.listItemText, { color: theme.textDetail }]}>{req}</Text>
              </View>
            ))}
          </View>
          
          <View style={[styles.section, { borderColor: theme.border }]}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Benefícios</Text>
            {job.benefits.map((benefit, index) => (
              <View key={index} style={styles.listItem}>
                <Text style={styles.bulletPoint}>•</Text>
                <Text style={[styles.listItemText, { color: theme.textDetail }]}>{benefit}</Text>
              </View>
            ))}
          </View>
          
          <View style={styles.actionButtons}>
            {isApplied ? (
              <TouchableOpacity style={[styles.appliedButton, { backgroundColor: theme.success }]}>
                <Text style={styles.appliedButtonText}>Candidatura Enviada</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity style={[styles.applyButton, { backgroundColor: theme.primary }]} onPress={() => onApply(job.id)}>
                <Text style={styles.applyButtonText}>Candidatar-se</Text>
              </TouchableOpacity>
            )}
            
            <TouchableOpacity style={[styles.shareLinkedInButton, { backgroundColor: theme.linkedin }]}>
              <Text style={styles.shareButtonText}>Compartilhar no LinkedIn</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
        
        <Modal
          animationType="slide"
          transparent={true}
          visible={showShareModal}
          onRequestClose={() => setShowShareModal(false)}
        >
          <View style={[styles.modalOverlay, { backgroundColor: theme.overlay }]}>
            <View style={[styles.modalContent, { backgroundColor: theme.card }]}>
              <Text style={[styles.modalTitle, { color: theme.text }]}>Compartilhar vaga</Text>
              
              <TouchableOpacity style={[styles.shareOption, { borderColor: theme.border }]}>
                <Text style={styles.shareOptionIcon}>📱</Text>
                <Text style={[styles.shareOptionText, { color: theme.text }]}>WhatsApp</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={[styles.shareOption, { borderColor: theme.border }]}>
                <Text style={styles.shareOptionIcon}>📧</Text>
                <Text style={[styles.shareOptionText, { color: theme.text }]}>E-mail</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={[styles.shareOption, { borderColor: theme.border }]}>
                <Text style={styles.shareOptionIcon}>🔗</Text>
                <Text style={[styles.shareOptionText, { color: theme.text }]}>Copiar link</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={[styles.shareOption, { borderColor: theme.border }]}>
                <Text style={styles.shareOptionIcon}>👥</Text>
                <Text style={[styles.shareOptionText, { color: theme.text }]}>Compartilhar com conexões</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.closeModalButton, { backgroundColor: theme.detailsContainer }]}
                onPress={() => setShowShareModal(false)}
              >
                <Text style={[styles.closeModalButtonText, { color: theme.text }]}>Fechar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </View>
    </SafeAreaView>
  );
};

// Tela de Rede (Conexões)
const NetworkScreen = ({ theme, connections }) => {
  const [searchQuery, setSearchQuery] = useState('');
  
  const filteredConnections = connections.filter(connection => 
    connection.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    connection.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    connection.company.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <Text style={[styles.mainTitle, { color: theme.text }]}>Sua Rede</Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
          Faça conexões com outros profissionais
        </Text>
      </View>
      
      <View style={[styles.searchContainer, { backgroundColor: theme.searchBackground }]}>
        <TextInput
          style={[styles.searchInput, { color: theme.text }]}
          placeholder="Procurar conexões..."
          placeholderTextColor={theme.textSecondary}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>
      
      <View style={styles.statsContainer}>
        <View style={[styles.statBox, { backgroundColor: theme.card }]}>
          <Text style={[styles.statNumber, { color: theme.primary }]}>153</Text>
          <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Conexões</Text>
        </View>
        
        <View style={[styles.statBox, { backgroundColor: theme.card }]}>
          <Text style={[styles.statNumber, { color: theme.primary }]}>27</Text>
          <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Pendentes</Text>
        </View>
        
        <View style={[styles.statBox, { backgroundColor: theme.card }]}>
          <Text style={[styles.statNumber, { color: theme.primary }]}>5</Text>
          <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Novas</Text>
        </View>
      </View>
      
      <Text style={[styles.sectionTitleNetwork, { color: theme.text }]}>Suas Conexões</Text>
      
      <FlatList
        data={filteredConnections}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={[styles.connectionCard, { backgroundColor: theme.card }]}>
            <Image source={{ uri: item.photo }} style={styles.connectionPhoto} />
            
            <View style={styles.connectionInfo}>
              <Text style={[styles.connectionName, { color: theme.text }]}>{item.name}</Text>
              <Text style={[styles.connectionTitle, { color: theme.textSecondary }]}>{item.title}</Text>
              <Text style={[styles.connectionCompany, { color: theme.textDetail }]}>{item.company}</Text>
              <Text style={[styles.mutualConnections, { color: theme.textDetail }]}>
                {item.mutualConnections} conexões em comum
              </Text>
            </View>
            
            <TouchableOpacity style={[styles.messageButton, { backgroundColor: theme.primary }]}>
              <Text style={styles.messageButtonText}>Mensagem</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
              Nenhuma conexão encontrada.
            </Text>
          </View>
        }
      />
      
      <TouchableOpacity style={[styles.inviteButton, { backgroundColor: theme.primary }]}>
        <Text style={styles.inviteButtonText}>Convidar contatos</Text>
      </TouchableOpacity>
    </View>
  );
};

// Tela de Notificações
const NotificationsScreen = ({ theme, notifications, markAsRead }) => {
  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <Text style={[styles.mainTitle, { color: theme.text }]}>Notificações</Text>
        <TouchableOpacity>
          <Text style={[styles.markAllRead, { color: theme.primary }]}>Marcar todas como lidas</Text>
        </TouchableOpacity>
      </View>
      
      <FlatList
        data={notifications}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={[
              styles.notificationItem, 
              { backgroundColor: theme.card },
              !item.read && { borderLeftColor: theme.notification, borderLeftWidth: 4 }
            ]}
            onPress={() => markAsRead(item.id)}
          >
            <View style={styles.notificationContent}>
            <Text style={[styles.notificationType, { color: theme.primary }]}>
                {item.type === 'job' ? '🔍 Vaga' : 
                 item.type === 'application' ? '📝 Candidatura' : 
                 item.type === 'connection' ? '👥 Conexão' : '📣 Informação'}
              </Text>
              <Text style={[styles.notificationTitle, { color: theme.text }]}>
                {item.title}
              </Text>
              <Text style={[styles.notificationMessage, { color: theme.textDetail }]}>
                {item.message}
              </Text>
              <Text style={[styles.notificationTime, { color: theme.textSecondary }]}>
                {item.time}
              </Text>
            </View>
            
            {!item.read && (
              <View style={[styles.unreadIndicator, { backgroundColor: theme.notification }]} />
            )}
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
              Você não tem notificações.
            </Text>
          </View>
        }
      />
    </View>
  );
};

// Tela de Perfil
const ProfileScreen = ({ theme, user, onEditProfile, toggleDarkMode, darkMode }) => {
  const [showIntegrationModal, setShowIntegrationModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editedUser, setEditedUser] = useState({...user});
  
  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.profileHeader}>
          <Text style={[styles.mainTitle, { color: theme.text }]}>Seu Perfil</Text>
          <TouchableOpacity onPress={() => setShowEditModal(true)}>
            <Text style={[styles.editProfileText, { color: theme.primary }]}>Editar perfil</Text>
          </TouchableOpacity>
        </View>
        
        <View style={[styles.profileCard, { backgroundColor: theme.card }]}>
          <Image source={{ uri: user.photo }} style={styles.profilePhoto} />
          
          <Text style={[styles.profileName, { color: theme.text }]}>{user.name}</Text>
          <Text style={[styles.profileTitle, { color: theme.textSecondary }]}>{user.title}</Text>
          
          <View style={styles.profileStatsRow}>
            <View style={styles.profileStat}>
              <Text style={[styles.profileStatNumber, { color: theme.primary }]}>{user.connections}</Text>
              <Text style={[styles.profileStatLabel, { color: theme.textSecondary }]}>Conexões</Text>
            </View>
            
            <View style={styles.profileStat}>
              <Text style={[styles.profileStatNumber, { color: theme.primary }]}>{user.savedJobs.length}</Text>
              <Text style={[styles.profileStatLabel, { color: theme.textSecondary }]}>Vagas salvas</Text>
            </View>
            
            <View style={styles.profileStat}>
              <Text style={[styles.profileStatNumber, { color: theme.primary }]}>{user.appliedJobs.length}</Text>
              <Text style={[styles.profileStatLabel, { color: theme.textSecondary }]}>Candidaturas</Text>
            </View>
          </View>
          
          <View style={[styles.divider, { backgroundColor: theme.border }]} />
          
          <View style={styles.profileContactInfo}>
            <Text style={[styles.contactInfoLabel, { color: theme.textSecondary }]}>E-mail:</Text>
            <Text style={[styles.contactInfoValue, { color: theme.text }]}>{user.email}</Text>
            
            <Text style={[styles.contactInfoLabel, { color: theme.textSecondary }]}>Telefone:</Text>
            <Text style={[styles.contactInfoValue, { color: theme.text }]}>{user.phone}</Text>
          </View>
        </View>
        
        <View style={[styles.skillsCard, { backgroundColor: theme.card }]}>
          <Text style={[styles.cardSectionTitle, { color: theme.text }]}>Competências</Text>
          
          <View style={styles.skillsList}>
            {user.skills.map((skill, index) => (
              <View key={index} style={[styles.skillTag, { backgroundColor: theme.detailsContainer }]}>
                <Text style={[styles.skillTagText, { color: theme.textDetail }]}>{skill}</Text>
              </View>
            ))}
          </View>
        </View>
        
        <View style={[styles.experienceCard, { backgroundColor: theme.card }]}>
          <Text style={[styles.cardSectionTitle, { color: theme.text }]}>Experiência Profissional</Text>
          
          {user.workExperience.map((exp, index) => (
            <View key={index} style={styles.experienceItem}>
              <Text style={[styles.experienceCompany, { color: theme.text }]}>{exp.company}</Text>
              <Text style={[styles.experiencePosition, { color: theme.textSecondary }]}>{exp.position}</Text>
              <Text style={[styles.experiencePeriod, { color: theme.textDetail }]}>{exp.period}</Text>
              <Text style={[styles.experienceDescription, { color: theme.textDetail }]}>{exp.description}</Text>
              {index < user.workExperience.length - 1 && (
                <View style={[styles.divider, { backgroundColor: theme.border }]} />
              )}
            </View>
          ))}
        </View>
        
        <View style={[styles.educationCard, { backgroundColor: theme.card }]}>
          <Text style={[styles.cardSectionTitle, { color: theme.text }]}>Formação Acadêmica</Text>
          
          {user.education.map((edu, index) => (
            <View key={index} style={styles.educationItem}>
              <Text style={[styles.educationInstitution, { color: theme.text }]}>{edu.institution}</Text>
              <Text style={[styles.educationDegree, { color: theme.textSecondary }]}>{edu.degree}</Text>
              <Text style={[styles.educationYear, { color: theme.textDetail }]}>{edu.year}</Text>
            </View>
          ))}
        </View>
        
        <View style={[styles.integrationsCard, { backgroundColor: theme.card }]}>
          <Text style={[styles.cardSectionTitle, { color: theme.text }]}>Integrações</Text>
          
          <TouchableOpacity 
            style={[styles.integrationItem, { borderColor: theme.border }]}
            onPress={() => setShowIntegrationModal(true)}
          >
            <View style={styles.integrationHeader}>
              <Text style={[styles.integrationTitle, { color: theme.text }]}>LinkedIn</Text>
              <View style={[
                styles.integrationStatus, 
                { backgroundColor: user.linkedInConnected ? theme.success : theme.border }
              ]}>
                <Text style={styles.integrationStatusText}>
                  {user.linkedInConnected ? 'Conectado' : 'Desconectado'}
                </Text>
              </View>
            </View>
            <Text style={[styles.integrationDescription, { color: theme.textDetail }]}>
              Sincronize seu perfil e conexões com o LinkedIn
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.integrationItem, { borderColor: theme.border }]}
            onPress={() => setShowIntegrationModal(true)}
          >
            <View style={styles.integrationHeader}>
              <Text style={[styles.integrationTitle, { color: theme.text }]}>GitHub</Text>
              <View style={[
                styles.integrationStatus, 
                { backgroundColor: user.githubConnected ? theme.success : theme.border }
              ]}>
                <Text style={styles.integrationStatusText}>
                  {user.githubConnected ? 'Conectado' : 'Desconectado'}
                </Text>
              </View>
            </View>
            <Text style={[styles.integrationDescription, { color: theme.textDetail }]}>
              Compartilhe seus projetos e contribuições do GitHub
            </Text>
          </TouchableOpacity>
        </View>
        
        <View style={[styles.settingsCard, { backgroundColor: theme.card }]}>
          <Text style={[styles.cardSectionTitle, { color: theme.text }]}>Configurações</Text>
          
          <View style={styles.settingItem}>
            <Text style={[styles.settingLabel, { color: theme.text }]}>Modo Escuro</Text>
            <Switch
              value={darkMode}
              onValueChange={toggleDarkMode}
              trackColor={{ false: theme.border, true: theme.primary }}
              thumbColor={darkMode ? theme.card : '#f4f3f4'}
            />
          </View>
          
          <View style={styles.settingItem}>
            <Text style={[styles.settingLabel, { color: theme.text }]}>Notificações</Text>
            <Switch
              value={user.notifications}
              trackColor={{ false: theme.border, true: theme.primary }}
              thumbColor={user.notifications ? theme.card : '#f4f3f4'}
            />
          </View>
        </View>
        
        <TouchableOpacity style={[styles.logoutButton, { backgroundColor: theme.detailsContainer }]}>
          <Text style={[styles.logoutButtonText, { color: theme.text }]}>Sair</Text>
        </TouchableOpacity>
      </ScrollView>
      
      {/* Modal de Integrações */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={showIntegrationModal}
        onRequestClose={() => setShowIntegrationModal(false)}
      >
        <View style={[styles.modalOverlay, { backgroundColor: theme.overlay }]}>
          <View style={[styles.modalContent, { backgroundColor: theme.card }]}>
            <Text style={[styles.modalTitle, { color: theme.text }]}>Integrações</Text>
            
            <View style={[styles.integrationModalItem, { borderColor: theme.border }]}>
              <Text style={[styles.integrationModalTitle, { color: theme.text }]}>LinkedIn</Text>
              <Text style={[styles.integrationModalDescription, { color: theme.textDetail }]}>
                Conectar com o LinkedIn permite:
              </Text>
              <View style={styles.integrationFeatureList}>
                <Text style={[styles.integrationFeature, { color: theme.textSecondary }]}>• Importar perfil</Text>
                <Text style={[styles.integrationFeature, { color: theme.textSecondary }]}>• Sincronizar conexões</Text>
                <Text style={[styles.integrationFeature, { color: theme.textSecondary }]}>• Compartilhar candidaturas</Text>
              </View>
              <TouchableOpacity style={[styles.connectButton, { backgroundColor: theme.linkedin }]}>
                <Text style={styles.connectButtonText}>Conectar ao LinkedIn</Text>
              </TouchableOpacity>
            </View>
            
            <View style={[styles.integrationModalItem, { borderColor: theme.border }]}>
              <Text style={[styles.integrationModalTitle, { color: theme.text }]}>GitHub</Text>
              <Text style={[styles.integrationModalDescription, { color: theme.textDetail }]}>
                Conectar com o GitHub permite:
              </Text>
              <View style={styles.integrationFeatureList}>
                <Text style={[styles.integrationFeature, { color: theme.textSecondary }]}>• Mostrar repositórios</Text>
                <Text style={[styles.integrationFeature, { color: theme.textSecondary }]}>• Exibir contribuições</Text>
                <Text style={[styles.integrationFeature, { color: theme.textSecondary }]}>• Destacar competências técnicas</Text>
              </View>
              <TouchableOpacity style={[styles.connectButton, { backgroundColor: theme.github }]}>
                <Text style={styles.connectButtonText}>Conectar ao GitHub</Text>
              </TouchableOpacity>
            </View>
            
            <TouchableOpacity 
              style={[styles.closeModalButton, { backgroundColor: theme.detailsContainer }]}
              onPress={() => setShowIntegrationModal(false)}
            >
              <Text style={[styles.closeModalButtonText, { color: theme.text }]}>Fechar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
      
      {/* Modal de Edição de Perfil */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={showEditModal}
        onRequestClose={() => setShowEditModal(false)}
      >
        <View style={[styles.modalOverlay, { backgroundColor: theme.overlay }]}>
          <View style={[styles.modalContent, { backgroundColor: theme.card }]}>
            <Text style={[styles.modalTitle, { color: theme.text }]}>Editar Perfil</Text>
            
            <View style={styles.editProfilePhoto}>
              <Image source={{ uri: editedUser.photo }} style={styles.editProfilePhotoImage} />
              <TouchableOpacity style={styles.editProfilePhotoButton}>
                <Text style={styles.editProfilePhotoButtonText}>Alterar foto</Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.editFormGroup}>
              <Text style={[styles.editLabel, { color: theme.textSecondary }]}>Nome</Text>
              <TextInput
                style={[styles.editInput, { 
                  color: theme.text, 
                  backgroundColor: theme.searchBackground,
                  borderColor: theme.border 
                }]}
                value={editedUser.name}
                onChangeText={(text) => setEditedUser({...editedUser, name: text})}
              />
            </View>
            
            <View style={styles.editFormGroup}>
              <Text style={[styles.editLabel, { color: theme.textSecondary }]}>Título Profissional</Text>
              <TextInput
                style={[styles.editInput, { 
                  color: theme.text, 
                  backgroundColor: theme.searchBackground,
                  borderColor: theme.border 
                }]}
                value={editedUser.title}
                onChangeText={(text) => setEditedUser({...editedUser, title: text})}
              />
            </View>
            
            <View style={styles.editFormGroup}>
              <Text style={[styles.editLabel, { color: theme.textSecondary }]}>Email</Text>
              <TextInput
                style={[styles.editInput, { 
                  color: theme.text, 
                  backgroundColor: theme.searchBackground,
                  borderColor: theme.border 
                }]}
                value={editedUser.email}
                onChangeText={(text) => setEditedUser({...editedUser, email: text})}
                keyboardType="email-address"
              />
            </View>
            
            <View style={styles.editFormGroup}>
              <Text style={[styles.editLabel, { color: theme.textSecondary }]}>Telefone</Text>
              <TextInput
                style={[styles.editInput, { 
                  color: theme.text, 
                  backgroundColor: theme.searchBackground,
                  borderColor: theme.border 
                }]}
                value={editedUser.phone}
                onChangeText={(text) => setEditedUser({...editedUser, phone: text})}
                keyboardType="phone-pad"
              />
            </View>
            
            <View style={styles.editFormActions}>
              <TouchableOpacity 
                style={[styles.cancelButton, { backgroundColor: theme.detailsContainer }]}
                onPress={() => setShowEditModal(false)}
              >
                <Text style={[styles.cancelButtonText, { color: theme.text }]}>Cancelar</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.saveButton, { backgroundColor: theme.primary }]}
                onPress={() => {
                  onEditProfile(editedUser);
                  setShowEditModal(false);
                }}
              >
                <Text style={styles.saveButtonText}>Salvar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

// Aplicativo principal
export default function App() {
  const [searchText, setSearchText] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('Todos');
  const [selectedJob, setSelectedJob] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [jobList, setJobList] = useState(jobs);
  const [profile, setProfile] = useState(userProfile);
  const [notificationsList, setNotificationsList] = useState(notifications);
  const [connectionsList] = useState(connections);
  
  // Detectar o tema do sistema
  const systemColorScheme = useColorScheme();
  
  // Inicializar o modo escuro com base nas preferências do sistema
  useEffect(() => {
    setDarkMode(systemColorScheme === 'dark');
    
    // Listener para mudanças no tema do sistema
    const subscription = Appearance.addChangeListener(({ colorScheme }) => {
      setDarkMode(colorScheme === 'dark');
    });
    
    return () => {
      subscription.remove();
    };
  }, [systemColorScheme]);
  
  // Tema atual
  const theme = getTheme(darkMode ? 'dark' : 'light');
  
  const filters = ['Todos', 'Estágio', 'Júnior', 'Pleno', 'Sênior'];
  
  const filteredJobs = jobList.filter(job => {
    const matchesSearchText = job.title.toLowerCase().includes(searchText.toLowerCase()) ||
                            job.description.toLowerCase().includes(searchText.toLowerCase());
    
    const matchesFilter = selectedFilter === 'Todos' || job.level === selectedFilter;
    
    return matchesSearchText && matchesFilter;
  });
  
  // Função para alternar o modo escuro
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };
  
  // Função para salvar/remover vaga dos favoritos
  const toggleSaved = (jobId) => {
    setJobList(prev => prev.map(job => 
      job.id === jobId ? {...job, saved: !job.saved} : job
    ));
    
    if (selectedJob && selectedJob.id === jobId) {
      setSelectedJob(prev => ({...prev, saved: !prev.saved}));
    }
    
    // Atualizar também o perfil do usuário
    if (profile.savedJobs.includes(jobId)) {
      setProfile(prev => ({
        ...prev, 
        savedJobs: prev.savedJobs.filter(id => id !== jobId)
      }));
    } else {
      setProfile(prev => ({
        ...prev,
        savedJobs: [...prev.savedJobs, jobId]
      }));
    }
  };
  
  // Função para aplicar a uma vaga
  const applyForJob = (jobId) => {
    // Verificar se já não está aplicado
    if (!profile.appliedJobs.includes(jobId)) {
      setProfile(prev => ({
        ...prev,
        appliedJobs: [...prev.appliedJobs, jobId]
      }));
      
      // Adicionar uma notificação
      const newNotification = {
        id: notificationsList.length + 1,
        type: 'application',
        title: 'Candidatura enviada',
        message: `Sua candidatura para a vaga ${jobList.find(job => job.id === jobId).title} foi enviada com sucesso!`,
        time: 'agora',
        read: false
      };
      
      setNotificationsList(prev => [newNotification, ...prev]);
      
      // Alerta de confirmação
      Alert.alert(
        "Candidatura Enviada",
        "Sua candidatura foi enviada com sucesso! Acompanhe o status nas suas notificações.",
        [{ text: "OK" }]
      );
    }
  };
  
  // Função para marcar notificação como lida
  const markNotificationAsRead = (notificationId) => {
    setNotificationsList(prev => prev.map(notification => 
      notification.id === notificationId ? {...notification, read: true} : notification
    ));
  };
  
  // Função para editar perfil
  const editProfile = (updatedProfile) => {
    setProfile(updatedProfile);
  };
  
  // Verificar se uma vaga já foi aplicada
  const isJobApplied = (jobId) => {
    return profile.appliedJobs.includes(jobId);
  };
  
  // Se um trabalho estiver selecionado, mostra a tela de detalhes
  if (selectedJob && activeTab === 'home') {
    return (
      <JobDetailScreen 
        job={selectedJob} 
        onBack={() => setSelectedJob(null)} 
        theme={theme} 
        toggleSaved={toggleSaved}
        onApply={applyForJob}
        isApplied={isJobApplied(selectedJob.id)}
      />
    );
  }
  
  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={darkMode ? "light-content" : "dark-content"} />
      
      {/* Tela inicial - Vagas */}
      {activeTab === 'home' && (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
          <View style={styles.headerRow}>
            <View style={styles.headerTitleContainer}>
              <Text style={[styles.mainTitle, { color: theme.text }]}>Vagas de TI</Text>
              <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
                Encontre as melhores oportunidades em tecnologia
              </Text>
            </View>
            
            <TouchableOpacity 
              style={[styles.themeToggle, { backgroundColor: theme.card }]} 
              onPress={toggleDarkMode}
            >
              <Text style={[styles.themeToggleText, { color: theme.text }]}>
                {darkMode ? "☀️" : "🌙"}
              </Text>
            </TouchableOpacity>
          </View>
          
          <View style={[styles.searchContainer, { backgroundColor: theme.searchBackground }]}>
            <TextInput
              style={[styles.searchInput, { color: theme.text }]}
              placeholder="Buscar vagas..."
              placeholderTextColor={theme.textSecondary}
              value={searchText}
              onChangeText={setSearchText}
            />
          </View>
          
          <View style={styles.filterContainer}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {filters.map(filter => (
                <TouchableOpacity
                  key={filter}
                  style={[
                    styles.filterButton,
                    { backgroundColor: theme.filter },
                    selectedFilter === filter ? { backgroundColor: theme.filterActive } : null
                  ]}
                  onPress={() => setSelectedFilter(filter)}
                >
                  <Text 
                    style={[
                      styles.filterText,
                      { color: theme.textDetail },
                      selectedFilter === filter ? styles.activeFilterText : null
                    ]}
                  >
                    {filter}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
          
          <FlatList
            data={filteredJobs}
            renderItem={({ item }) => (
              <JobCard 
                job={item} 
                onPress={(job) => setSelectedJob(job)}
                theme={theme}
                toggleSaved={toggleSaved}
              />
            )}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={styles.jobsList}
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
                  Nenhuma vaga encontrada
                </Text>
              </View>
            }
          />
        </View>
      )}
      
      {/* Tela de Rede */}
      {activeTab === 'network' && (
        <NetworkScreen 
          theme={theme} 
          connections={connectionsList} 
        />
      )}
      
      {/* Tela de Notificações */}
      {activeTab === 'notifications' && (
        <NotificationsScreen 
          theme={theme} 
          notifications={notificationsList}
          markAsRead={markNotificationAsRead}
        />
      )}
      
      {/* Tela de Perfil */}
      {activeTab === 'profile' && (
        <ProfileScreen 
          theme={theme} 
          user={profile}
          onEditProfile={editProfile}
          toggleDarkMode={toggleDarkMode}
          darkMode={darkMode}
        />
      )}
      
      {/* Barra de navegação inferior */}
      <TabBar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        theme={theme} 
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  headerTitleContainer: {
    flex: 1,
  },
  header: {
    marginBottom: 24,
  },
  mainTitle: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  detailTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    marginTop: 4,
  },
  themeToggle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 16,
  },
  themeToggleText: {
    fontSize: 18,
  },
  searchContainer: {
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.5,
    elevation: 2,
  },
  searchInput: {
    fontSize: 16,
  },
  filterContainer: {
    marginBottom: 16,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
    elevation: 1,
  },
  filterText: {
    fontSize: 14,
  },
  activeFilterText: {
    color: 'white',
    fontWeight: 'bold',
  },
  jobsList: {
    paddingBottom: 80, // Espaço para a barra de navegação
  },
  card: {
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.5,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  companyInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  companyLogo: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  companyName: {
    fontSize: 14,
  },
  saveIcon: {
    fontSize: 24,
    color: '#FFD700',
  },
  cardTagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  levelBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginRight: 8,
    marginBottom: 8,
  },
  levelText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginRight: 8,
    marginBottom: 8,
  },
  tagText: {
    fontSize: 12,
  },
  description: {
    fontSize: 14,
    marginBottom: 12,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  postedText: {
    fontSize: 12,
  },
  applicantsText: {
    fontSize: 12,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  emptyText: {
    marginTop: 8,
    fontSize: 16,
  },
  
  // Detalhes da vaga
  detailHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  backButton: {
    padding: 4,
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: '500',
  },
  detailActionButtons: {
    flexDirection: 'row',
  },
  actionIcon: {
    fontSize: 24,
    marginLeft: 16,
    color: '#FFD700',
  },
  companyInfoDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  companyLogoDetail: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 12,
  },
  companyNameDetail: {
    fontSize: 16,
    marginBottom: 4,
  },
  postedTextDetail: {
    fontSize: 12,
  },
  tagContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 20,
  },
  section: {
    marginBottom: 24,
    paddingBottom: 24,
    borderBottomWidth: 1,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  sectionText: {
    fontSize: 16,
    lineHeight: 24,
  },
  listItem: {
    flexDirection: 'row',
    marginBottom: 8,
    paddingLeft: 4,
  },
  bulletPoint: {
    fontSize: 16,
    marginRight: 8,
    color: '#2196F3',
  },
  listItemText: {
    fontSize: 16,
    flex: 1,
  },
  actionButtons: {
    marginTop: 8,
    marginBottom: 32,
  },
  applyButton: {
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  applyButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  appliedButton: {
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  appliedButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  shareLinkedInButton: {
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
  },
  shareButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  
  // Tab Bar
  tabBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  tabItem: {
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: '#2196F3',
  },
  tabIcon: {
    fontSize: 24,
    marginBottom: 4,
  },
  tabLabel: {
    fontSize: 12,
  },
  notificationBadge: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: 'red',
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationBadgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  
  // Modal
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    width: '90%',
    maxHeight: '80%',
    borderRadius: 8,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  shareOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  shareOptionIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  shareOptionText: {
    fontSize: 16,
  },
  closeModalButton: {
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
    marginTop: 16,
  },
  closeModalButtonText: {
    fontSize: 16,
    fontWeight: '500',
  },
  
  // Connections Screen
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
    padding: 16,
    borderRadius: 8,
    marginHorizontal: 4,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
  },
  sectionTitleNetwork: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  connectionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
  },
  connectionPhoto: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  connectionInfo: {
    flex: 1,
  },
  connectionName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  connectionTitle: {
    fontSize: 14,
    marginBottom: 2,
  },
  connectionCompany: {
    fontSize: 12,
    marginBottom: 4,
  },
  mutualConnections: {
    fontSize: 12,
  },
  messageButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
  },
  messageButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  inviteButton: {
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 80, // Espaço para a barra de navegação
  },
  inviteButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  
  // Notifications Screen
  markAllRead: {
    fontSize: 14,
    fontWeight: '500',
  },
  notificationItem: {
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    flexDirection: 'row',
  },
  notificationContent: {
    flex: 1,
  },
  notificationType: {
    fontSize: 12,
    marginBottom: 4,
    fontWeight: 'bold',
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  notificationMessage: {
    fontSize: 14,
    marginBottom: 4,
  },
  notificationTime: {
    fontSize: 12,
  },
  unreadIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: 12,
    alignSelf: 'center',
  },
  
  // Profile Screen
  profileHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  editProfileText: {
    fontSize: 14,
    fontWeight: '500',
  },
  profileCard: {
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    alignItems: 'center',
  },
  profilePhoto: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
  },
  profileName: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  profileTitle: {
    fontSize: 16,
    marginBottom: 16,
  },
  profileStatsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 16,
  },
  profileStat: {
    alignItems: 'center',
  },
  profileStatNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  profileStatLabel: {
    fontSize: 12,
  },
  divider: {
    height: 1,
    width: '100%',
    marginVertical: 16,
  },
  profileContactInfo: {
    width: '100%',
  },
  contactInfoLabel: {
    fontSize: 14,
    marginBottom: 4,
  },
  contactInfoValue: {
    fontSize: 16,
    marginBottom: 12,
  },
  
  // Skill & Education Cards
  skillsCard: {
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
  },
  cardSectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  skillsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  skillTag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    marginBottom: 8,
  },
  skillTagText: {
    fontSize: 14,
  },
  experienceCard: {
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
  },
  experienceItem: {
    marginBottom: 16,
  },
  experienceCompany: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  experiencePosition: {
    fontSize: 14,
    marginBottom: 4,
  },
  experiencePeriod: {
    fontSize: 12,
    marginBottom: 8,
  },
  experienceDescription: {
    fontSize: 14,
    lineHeight: 20,
  },
  educationCard: {
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
  },
  educationItem: {
    marginBottom: 16,
  },
  educationInstitution: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  educationDegree: {
    fontSize: 14,
    marginBottom: 4,
  },
  educationYear: {
    fontSize: 12,
  },
  
  // Integrations
  integrationsCard: {
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
  },
  integrationItem: {
    borderBottomWidth: 1,
    paddingBottom: 16,
    marginBottom: 16,
  },
  integrationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  integrationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  integrationStatus: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  integrationStatusText: {
    color: 'white',
    fontSize: 12,
  },
  integrationDescription: {
    fontSize: 14,
  },
  
  // Integrations Modal
  integrationModalItem: {
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
  },
  integrationModalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  integrationModalDescription: {
    fontSize: 14,
    marginBottom: 8,
  },
  integrationFeatureList: {
    marginBottom: 16,
  },
  integrationFeature: {
    fontSize: 14,
    marginBottom: 4,
  },
  connectButton: {
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  connectButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  
  // Settings
  settingsCard: {
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  settingLabel: {
    fontSize: 16,
  },
  logoutButton: {
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginBottom: 80, // Espaço para a barra de navegação
  },
  logoutButtonText: {
    fontSize: 16,
    fontWeight: '500',
  },
  
  // Edit Profile Modal
  editProfilePhoto: {
    alignItems: 'center',
    marginBottom: 16,
  },
  editProfilePhotoImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 8,
  },
  editProfilePhotoButton: {
    backgroundColor: '#2196F3',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
  },
  editProfilePhotoButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  editFormGroup: {
    marginBottom: 16,
  },
  editLabel: {
    fontSize: 14,
    marginBottom: 8,
  },
  editInput: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 16,
  },
  editFormActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  cancelButton: {
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    flex: 1,
    marginRight: 8,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '500',
  },
  saveButton: {
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    flex: 1,
    marginLeft: 8,
    alignItems: 'center',
  },
  saveButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});