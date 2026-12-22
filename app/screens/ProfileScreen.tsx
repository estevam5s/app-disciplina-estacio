import React, { useState, useEffect } from 'react';
import { connections, jobs, notifications, userProfile } from '../data/informations';
import { styles } from '../estilos/styles';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity,
  ScrollView,
  Image,
  Switch,
  Modal
} from 'react-native';

// Imagens e ícones para o perfil e empresas
// const profileImage = require('../assets/images/rocketseat.jpg');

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
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default ProfileScreen;