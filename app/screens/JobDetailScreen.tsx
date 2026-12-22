import { connections, jobs, notifications, userProfile } from '../data/informations';
import { styles } from '../estilos/styles';
import React, { useState, useEffect } from 'react';
import TechnologyBadge from '../components/TechnologyBadge';

import { 
  View, 
  Text, 
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Image,
  Modal,
  Alert,
  Linking,
} from 'react-native';

// adicionar essas duas funcoes no diretorio screens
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
  
  // Função para compartilhar nas redes sociais
  const shareToSocialMedia = (platform) => {
    let url = '';
    const jobTitle = encodeURIComponent(`Vaga: ${job.title} em ${job.company}`);
    const jobDesc = encodeURIComponent(`Estou interessado(a) nesta vaga de ${job.title} em ${job.company}. Confira mais detalhes!`);
    
    switch(platform) {
      case 'linkedin':
        url = `https://www.linkedin.com/sharing/share-offsite/?url=https://techjobs.app/vagas/${job.id}&title=${jobTitle}&summary=${jobDesc}`;
        break;
      case 'twitter':
        url = `https://twitter.com/intent/tweet?text=${jobDesc}&url=https://techjobs.app/vagas/${job.id}`;
        break;
      case 'facebook':
        url = `https://www.facebook.com/sharer/sharer.php?u=https://techjobs.app/vagas/${job.id}&quote=${jobDesc}`;
        break;
      case 'whatsapp':
        url = `whatsapp://send?text=${jobDesc} https://techjobs.app/vagas/${job.id}`;
        break;
      case 'email':
        url = `mailto:?subject=${jobTitle}&body=${jobDesc} https://techjobs.app/vagas/${job.id}`;
        break;
      case 'copy':
        // Simular a cópia de um link
        Alert.alert("Link Copiado", "Link da vaga copiado para a área de transferência!");
        return;
    }
    
    // Abrir URL se possível
    Linking.canOpenURL(url).then(supported => {
      if (supported) {
        Linking.openURL(url);
      } else {
        Alert.alert("Erro", `Não foi possível abrir ${platform}.`);
      }
    });
    
    setShowShareModal(false);
  };
  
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
            <Image source={job.companyLogo} style={styles.companyLogoDetail} />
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
          
          <View style={styles.techDetailContainer}>
            <Text style={[styles.techDetailTitle, { color: theme.text }]}>Tecnologias</Text>
            <View style={styles.techBadgeContainer}>
              {job.technologies && job.technologies.map((tech, index) => (
                <TechnologyBadge key={index} tech={tech} theme={theme} />
              ))}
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
            
            <TouchableOpacity 
              style={[styles.shareLinkedInButton, { backgroundColor: theme.linkedin }]}
              onPress={() => shareToSocialMedia('linkedin')}
            >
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
              
              <TouchableOpacity 
                style={[styles.shareOption, { borderColor: theme.border }]}
                onPress={() => shareToSocialMedia('whatsapp')}
              >
                <Text style={styles.shareOptionIcon}>📱</Text>
                <Text style={[styles.shareOptionText, { color: theme.text }]}>WhatsApp</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.shareOption, { borderColor: theme.border }]}
                onPress={() => shareToSocialMedia('email')}
              >
                <Text style={styles.shareOptionIcon}>📧</Text>
                <Text style={[styles.shareOptionText, { color: theme.text }]}>E-mail</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.shareOption, { borderColor: theme.border }]}
                onPress={() => shareToSocialMedia('copy')}
              >
                <Text style={styles.shareOptionIcon}>🔗</Text>
                <Text style={[styles.shareOptionText, { color: theme.text }]}>Copiar link</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.shareOption, { borderColor: theme.border }]}
                onPress={() => shareToSocialMedia('linkedin')}
              >
                <Text style={styles.shareOptionIcon}>💼</Text>
                <Text style={[styles.shareOptionText, { color: theme.text }]}>LinkedIn</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.shareOption, { borderColor: theme.border }]}
                onPress={() => shareToSocialMedia('twitter')}
              >
                <Text style={styles.shareOptionIcon}>🐦</Text>
                <Text style={[styles.shareOptionText, { color: theme.text }]}>Twitter</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.shareOption, { borderColor: theme.border }]}
                onPress={() => shareToSocialMedia('facebook')}
              >
                <Text style={styles.shareOptionIcon}>👥</Text>
                <Text style={[styles.shareOptionText, { color: theme.text }]}>Facebook</Text>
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

export default JobDetailScreen;