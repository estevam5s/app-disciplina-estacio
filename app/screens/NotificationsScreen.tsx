import React, { useState, useEffect } from 'react';
import { connections, jobs, notifications, userProfile } from '../data/informations';
import { styles } from '../estilos/styles';
import { 
  View, 
  Text, 
  FlatList,
  TouchableOpacity
} from 'react-native';
  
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

export default NotificationsScreen;