import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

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

interface JobCardProps {
  job: Job;
  onPress: (job: Job) => void;
}

const JobCard: React.FC<JobCardProps> = ({ job, onPress }) => {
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
    <TouchableOpacity style={styles.card} onPress={() => onPress(job)}>
      <View style={styles.header}>
        <Text style={styles.title}>{job.title}</Text>
        <View style={[styles.levelBadge, { backgroundColor: getLevelColor(job.level) }]}>
          <Text style={styles.levelText}>{job.level}</Text>
        </View>
      </View>
      
      <View style={styles.details}>
        <View style={styles.detailItem}>
          <Ionicons name="business" size={16} color="#555" />
          <Text style={styles.detailText}>{job.company}</Text>
        </View>
        
        <View style={styles.detailItem}>
          <Ionicons name="location" size={16} color="#555" />
          <Text style={styles.detailText}>{job.location}</Text>
        </View>
        
        <View style={styles.detailItem}>
          <Ionicons name="cash" size={16} color="#555" />
          <Text style={styles.detailText}>{job.salary}</Text>
        </View>
      </View>
      
      <Text style={styles.description} numberOfLines={2}>
        {job.description}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.5,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    flex: 1,
    marginRight: 8,
  },
  levelBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  levelText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  details: {
    marginBottom: 12,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  detailText: {
    marginLeft: 8,
    fontSize: 14,
    color: '#555',
  },
  description: {
    fontSize: 14,
    color: '#777',
  },
});

export default JobCard;