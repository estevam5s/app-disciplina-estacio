import { connections, jobs, notifications, userProfile } from './data/informations';
import { styles } from './estilos/styles';
import { getTheme } from '../constants/theme';
import React, { useState, useEffect } from 'react';
import ProfileScreen from './screens/ProfileScreen';
import TabBar from './components/TabBar';
import JobDetailScreen from './screens/JobDetailScreen';
import NetworkScreen from './screens/NetworkScreen';
import JobCard from './components/JobCard';
import AuthScreen from './screens/AuthScreen';
import NotificationsScreen from './screens/NotificationsScreen';
import { 
  View, 
  Text, 
  FlatList, 
  TextInput, 
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
  useColorScheme,
  Appearance,
  Alert,
} from 'react-native';

// Aplicativo principal
export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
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
  
  // Função para login
  const handleLogin = () => {
    setIsAuthenticated(true);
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
  
  // Se não estiver autenticado, mostrar tela de login
  if (!isAuthenticated) {
    return (
      <AuthScreen onLogin={handleLogin} theme={theme} />
    );
  }
  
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
