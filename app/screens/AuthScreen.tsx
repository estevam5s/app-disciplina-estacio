import React, { useState, useEffect } from 'react';
import { styles } from '../estilos/styles';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity,
  ImageBackground
} from 'react-native';
import ProfileScreen from '../screens/ProfileScreen';

// Tela de Login
const AuthScreen = ({ onLogin, theme }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  const handleLogin = () => {
    if (username === 'admin' && password === 'admin') {
      onLogin();
    } else {
      setError('Usuário ou senha incorretos');
    }
  };
  
  return (
    <View style={styles.authContainer}>
      <ImageBackground
        source={{ uri: 'https://source.unsplash.com/random/1080x1920/?tech' }}
        style={styles.authBackground}
      >
        <View style={styles.authOverlay}>
          <View style={[styles.authCard, { backgroundColor: theme.authCard }]}>
            <View style={styles.logoContainer}>
              <Text style={[styles.logoText, { color: theme.primary }]}>TechJobs</Text>
              <Text style={[styles.logoSubtitle, { color: theme.textSecondary }]}>Conectando talentos e oportunidades</Text>
            </View>
            
            <Text style={[styles.authTitle, { color: theme.text }]}>Login</Text>
            
            {error ? (
              <Text style={styles.errorText}>{error}</Text>
            ) : null}
            
            <View style={styles.inputContainer}>
              <Text style={[styles.inputLabel, { color: theme.textSecondary }]}>Usuário</Text>
              <TextInput
                style={[styles.authInput, { 
                  backgroundColor: theme.searchBackground,
                  borderColor: theme.border,
                  color: theme.text
                }]}
                placeholder="Digite seu usuário"
                placeholderTextColor={theme.textSecondary}
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none"
              />
            </View>
            
            <View style={styles.inputContainer}>
              <Text style={[styles.inputLabel, { color: theme.textSecondary }]}>Senha</Text>
              <TextInput
                style={[styles.authInput, { 
                  backgroundColor: theme.searchBackground,
                  borderColor: theme.border,
                  color: theme.text
                }]}
                placeholder="Digite sua senha"
                placeholderTextColor={theme.textSecondary}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
            </View>
            
            <TouchableOpacity style={styles.forgotPassword}>
              <Text style={[styles.forgotPasswordText, { color: theme.primary }]}>
                Esqueceu a senha?
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.loginButton, { backgroundColor: theme.primary }]}
              onPress={handleLogin}
            >
              <Text style={styles.loginButtonText}>Entrar</Text>
            </TouchableOpacity>
            
            <View style={styles.socialLoginContainer}>
              <Text style={[styles.socialLoginText, { color: theme.textSecondary }]}>
                Ou entre com
              </Text>
              
              <View style={styles.socialButtons}>
                <TouchableOpacity style={[styles.socialButton, { backgroundColor: theme.github }]}>
                  <Text style={styles.socialButtonIcon}>🔗</Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={[styles.socialButton, { backgroundColor: theme.linkedin }]}>
                  <Text style={styles.socialButtonIcon}>🔗</Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={[styles.socialButton, { backgroundColor: theme.facebook }]}>
                  <Text style={styles.socialButtonIcon}>🔗</Text>
                </TouchableOpacity>
              </View>
            </View>
            
            <View style={styles.registerContainer}>
              <Text style={[styles.registerText, { color: theme.textSecondary }]}>
                Não tem uma conta?
              </Text>
              <TouchableOpacity>
                <Text style={[styles.registerLink, { color: theme.primary }]}> Cadastre-se</Text>
              </TouchableOpacity>
            </View>
          </View>
          
          <View style={styles.themeToggleAuth}>
            <TouchableOpacity 
              style={[styles.themeToggleButtonAuth, { backgroundColor: theme.card }]} 
              onPress={() => {}}
            >
              <Text style={styles.themeToggleTextAuth}>
                {theme === 'dark' ? "☀️" : "🌙"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
};

export default AuthScreen;