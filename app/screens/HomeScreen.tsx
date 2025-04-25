import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  TextInput, 
  TouchableOpacity,
  ScrollView,
  SafeAreaView
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { StackNavigationProp } from '@react-navigation/stack';
import JobCard from '../components/JobCard';
import jobs from '../data/jobs';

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

type RootStackParamList = {
  Home: undefined;
  JobDetail: { job: Job };
};

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;

interface HomeScreenProps {
  navigation: HomeScreenNavigationProp;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const [searchText, setSearchText] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('Todos');
  
  // Filtros disponíveis
  const filters = ['Todos', 'Estágio', 'Júnior', 'Pleno', 'Sênior'];
  
  // Filtrar vagas com base no texto e no filtro selecionado
  const filteredJobs = jobs.filter(job => {
    const matchesSearchText = job.title.toLowerCase().includes(searchText.toLowerCase()) ||
                            job.description.toLowerCase().includes(searchText.toLowerCase());
    
    const matchesFilter = selectedFilter === 'Todos' || job.level === selectedFilter;
    
    return matchesSearchText && matchesFilter;
  });
  
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Vagas de TI</Text>
          <Text style={styles.subtitle}>
            Encontre as melhores oportunidades em tecnologia
          </Text>
        </View>
        
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={24} color="#999" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar vagas..."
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
                  selectedFilter === filter ? styles.activeFilter : null
                ]}
                onPress={() => setSelectedFilter(filter)}
              >
                <Text 
                  style={[
                    styles.filterText,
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
              onPress={(job) => navigation.navigate('JobDetail', { job })}
            />
          )}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.jobsList}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons name="search-off" size={48} color="#ccc" />
              <Text style={styles.emptyText}>
                Nenhuma vaga encontrada
              </Text>
            </View>
          }
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.5,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  filterContainer: {
    marginBottom: 16,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'white',
    marginRight: 8,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
  },
  activeFilter: {
    backgroundColor: '#2196F3',
  },
  filterText: {
    fontSize: 14,
    color: '#666',
  },
  activeFilterText: {
    color: 'white',
    fontWeight: 'bold',
  },
  jobsList: {
    paddingBottom: 16,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  emptyText: {
    marginTop: 8,
    fontSize: 16,
    color: '#999',
  },
});

export default HomeScreen;