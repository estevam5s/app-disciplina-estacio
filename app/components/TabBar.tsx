import React, { useState, useEffect } from 'react';
import { styles } from '../estilos/styles';
import { 
  View, 
  TouchableOpacity,
  Text
} from 'react-native';

// Imagens e ícones para o perfil e empresas
// const profileImage = require('../assets/images/rocketseat.jpg');

const TabBar = ({ activeTab, setActiveTab, theme }) => {
  const tabs = [
    { id: 'home', label: 'Vagas', icon: '🏠' },
    { id: 'network', label: 'Rede', icon: '👥' },
    { id: 'notifications', label: 'Notificações', icon: '🔔' },
    { id: 'profile', label: 'Perfil', icon: '👤' }
  ];
  
  return (
    <View style={[styles.tabBar, { backgroundColor: theme.tabBar, borderTopColor: theme.border }]}>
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

export default TabBar;