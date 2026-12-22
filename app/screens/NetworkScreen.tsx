import React, { useState, useEffect } from 'react';
import { styles } from '../estilos/styles';
import { 
  View, 
  Text, 
  FlatList, 
  TextInput, 
  TouchableOpacity,
  Image,
} from 'react-native';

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

export default NetworkScreen;