import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  SafeAreaView 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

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

type JobDetailScreenRouteProp = RouteProp<RootStackParamList, 'JobDetail'>;
type JobDetailScreenNavigationProp = StackNavigationProp<RootStackParamList, 'JobDetail'>;

interface JobDetailScreenProps {
  route: JobDetailScreenRouteProp;
  navigation: JobDetailScreenNavigationProp;
}

const JobDetailScreen: React.FC<JobDetailScreenProps> = ({ route, navigation }) => {
  const { job } = route.params;
  
  // Função para determinar a cor do nível da vaga
  const getLevelColor = (level: string): string => {
    switch (level) {
      case 'Estágio':
        return '#4CAF50'; // Verde
      case 'Júnior':
        return '#2196F3'; // Azul
      case 'Pleno':
        return '#FF9800'; // Laranja
      case 'Sênior':
        return '#F44336'; // Vermelho
      default:
        return '#9E9E9E'; // Cinza
    }
  };
  
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={24} color="#333" />
          </TouchableOpacity>
          
          <View style={styles.header}>
            <Text style={styles.title}>{job.title}</Text>
            <View style={[styles.levelBadge, { backgroundColor: getLevelColor(job.level) }]}>
              <Text style={styles.levelText}>{job.level}</Text>
            </View>
          </View>
          
          <View style={styles.companyInfo}>
            <Ionicons name="business" size={20} color="#555" />
            <Text style={styles.companyText}>{job.company}</Text>
          </View>
          
          <View style={styles.detailsContainer}>
            <View style={styles.detailItem}>
              <Ionicons name="location" size={20} color="#555" />
              <Text style={styles.detailText}>{job.location}</Text>
            </View>
            
            <View style={styles.detailItem}>
              <Ionicons name="cash" size={20} color="#555" />
              <Text style={styles.detailText}>{job.salary}</Text>
            </View>
          </View>
          
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Descrição</Text>
            <Text style={styles.sectionText}>{job.description}</Text>
          </View>
          
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Requisitos</Text>
            {job.requirements.map((req, index) => (
              <View key={index} style={styles.requirementItem}>
                <Ionicons name="checkmark-circle" size={16} color="#2196F3" />
                <Text style={styles.requirementText}>{req}</Text>
              </View>
            ))}
          </View>
          
          <TouchableOpacity style={styles.applyButton}>
            <Text style={styles.applyButtonText}>Candidatar-se</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    padding: 16,
  },
  backButton: {
    marginBottom: 16,
  },
  header: {
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  levelBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 4,
    marginBottom: 16,
  },
  levelText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  companyInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  companyText: {
    fontSize: 18,
    fontWeight: '500',
    color: '#333',
    marginLeft: 8,
  },
  detailsContainer: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 16,
    marginBottom: 24,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  detailText: {
    fontSize: 16,
    color: '#555',
    marginLeft: 8,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  sectionText: {
    fontSize: 16,
    color: '#555',
    lineHeight: 24,
  },
  requirementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  requirementText: {
    fontSize: 16,
    color: '#555',
    marginLeft: 8,
    flex: 1,
  },
  applyButton: {
    backgroundColor: '#2196F3',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginBottom: 32,
  },
  applyButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default JobDetailScreen;