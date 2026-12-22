import React, { useState, useEffect } from 'react';
import TechnologyBadge from '../components/TechnologyBadge';
import { styles } from '../estilos/styles';
import { 
  View, 
  Text, 
  Image,
  TouchableOpacity
} from 'react-native';
// Imagens de empresas reais
const companyLogos = {
  techCorp: { uri: 'https://logo.clearbit.com/google.com' },
  webSolutions: { uri: 'https://logo.clearbit.com/microsoft.com' },
  cloudServices: { uri: 'https://logo.clearbit.com/amazon.com' },
  designStudio: { uri: 'https://logo.clearbit.com/figma.com' },
  productInnovations: { uri: 'https://logo.clearbit.com/apple.com' },
  techStartups: { uri: 'https://logo.clearbit.com/facebook.com' }
};

// Componente para cartão de vaga
const JobCard = ({ job, onPress, theme, toggleSaved }) => {
  const getLevelColor = (level: string | number) => {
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
          <Image source={job.companyLogo} style={styles.companyLogo} />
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
      
      <View style={styles.techContainer}>
        {job.technologies && job.technologies.map((tech, index) => (
          <TechnologyBadge key={index} tech={tech} theme={theme} />
        ))}
      </View>
      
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

export default JobCard;