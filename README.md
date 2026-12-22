# VagasTI - Aplicativo Mobile para Vagas de Tecnologia

<div align="center">
  <img src="assets/logo.png" alt="VagasTI Logo" width="200"/>
  <h3>Encontre as melhores oportunidades em tecnologia</h3>
</div>

## 📱 Sobre o Projeto

VagasTI é um aplicativo mobile desenvolvido em React Native que conecta profissionais de tecnologia a oportunidades de emprego. O aplicativo oferece uma experiência completa de busca de vagas, rede de contatos profissionais, gerenciamento de perfil e integração com outras plataformas.

## ✨ Funcionalidades

### 🔍 Busca de Vagas
- Exploração de vagas por nível de experiência (Estágio, Júnior, Pleno, Sênior)
- Busca por palavra-chave em títulos e descrições
- Filtros avançados para encontrar a vaga ideal
- Visualização detalhada com requisitos, responsabilidades e benefícios
- Opção para salvar vagas favoritas
- Sistema de candidatura integrado

### 👥 Rede Social Profissional
- Conexão com outros profissionais de tecnologia
- Visualização de conexões em comum
- Estatísticas da sua rede de contatos
- Sistema de mensagens diretas
- Convites para novos contatos

### 🔔 Sistema de Notificações
- Alertas sobre novas vagas compatíveis com seu perfil
- Atualizações de status das suas candidaturas
- Notificações sobre novas conexões
- Alertas sobre mensagens recebidas
- Indicadores visuais para itens não lidos

### 👤 Perfil Completo
- Informações profissionais detalhadas
- Histórico de experiências
- Formação acadêmica
- Competências e habilidades técnicas
- Vagas salvas e candidaturas enviadas

### 🔄 Integrações Externas
- Sincronização com LinkedIn para importar perfil e compartilhar vagas
- Conexão com GitHub para destacar projetos e contribuições
- Compartilhamento de vagas via WhatsApp, e-mail e outras plataformas

### 🌙 Modo Escuro
- Suporte completo a tema claro e escuro
- Detecção automática das preferências do sistema
- Alternância manual entre os temas

## 🛠️ Tecnologias Utilizadas

- **React Native**: Framework para desenvolvimento mobile multiplataforma
- **Expo**: Plataforma simplificada para desenvolvimento React Native
- **TypeScript**: Linguagem com tipagem estática para maior robustez
- **React Navigation**: Biblioteca para navegação entre telas
- **React Native Vector Icons**: Conjunto de ícones para a interface
- **Async Storage**: Armazenamento local de dados
- **Context API**: Gerenciamento de estado global
- **Axios**: Cliente HTTP para requisições à API

## 📂 Estrutura do Projeto

```
src/
├── components/        # Componentes reutilizáveis
│   ├── JobCard.tsx    # Cartão de vaga
│   ├── TabBar.tsx     # Barra de navegação
│   └── ...
├── screens/           # Telas do aplicativo
│   ├── HomeScreen.tsx        # Tela inicial com vagas
│   ├── JobDetailScreen.tsx   # Detalhes da vaga
│   ├── NetworkScreen.tsx     # Rede de contatos
│   ├── NotificationsScreen.tsx # Notificações
│   ├── ProfileScreen.tsx     # Perfil do usuário
│   └── ...
├── data/              # Dados simulados (substituir por API)
│   ├── jobs.ts        # Dados de vagas
│   ├── users.ts       # Dados de usuário
│   └── ...
├── services/          # Serviços externos
│   ├── api.ts         # Configuração do Axios
│   ├── linkedin.ts    # Integração com LinkedIn
│   └── ...
├── hooks/             # Custom hooks
│   ├── useTheme.ts    # Hook para gerenciar tema
│   └── ...
├── contexts/          # Contextos React
│   ├── ThemeContext.tsx  # Gerenciamento de tema
│   ├── AuthContext.tsx   # Autenticação
│   └── ...
├── utils/             # Funções utilitárias
│   ├── formatters.ts  # Formatadores de texto
│   └── ...
├── styles/            # Estilos compartilhados
│   ├── colors.ts      # Paleta de cores
│   ├── theme.ts       # Definição de temas
│   └── ...
└── App.tsx            # Componente principal
```

## 🚀 Como Executar

### Pré-requisitos

- Node.js (versão 14 ou superior)
- npm ou yarn
- Expo CLI
- Emulador de iOS/Android ou dispositivo físico

### Configuração

1. Clone o repositório:
   ```bash
   git clone https://github.com/seu-usuario/vagasti.git
   cd vagasti
   ```

2. Instale as dependências:
   ```bash
   npm install
   # ou
   yarn install
   ```

3. Inicie o servidor de desenvolvimento:
   ```bash
   npx expo start
   ```

4. Execute no emulador ou dispositivo:
   - Pressione `a` para abrir no emulador Android
   - Pressione `i` para abrir no emulador iOS
   - Escaneie o QR code com o aplicativo Expo Go no seu dispositivo

## 📱 Telas do Aplicativo

### Tela Inicial (Vagas)
![Tela Inicial](assets/screenshots/home.png)

A tela inicial apresenta uma lista de vagas disponíveis, com filtros por nível de experiência e campo de busca. Cada vaga mostra informações básicas como título, empresa, local e salário.

### Detalhes da Vaga
![Detalhes da Vaga](assets/screenshots/job-detail.png)

Ao selecionar uma vaga, o usuário acessa a tela de detalhes, que mostra descrição completa, requisitos, responsabilidades, benefícios e opções para candidatura e compartilhamento.

### Rede de Contatos
![Rede de Contatos](assets/screenshots/network.png)

A tela de rede permite gerenciar conexões profissionais, visualizar estatísticas e iniciar conversas.

### Notificações
![Notificações](assets/screenshots/notifications.png)

Sistema completo de notificações, categorizado por tipo e com indicadores visuais para itens não lidos.

### Perfil do Usuário
![Perfil](assets/screenshots/profile.png)

Perfil profissional completo com experiências, formação, habilidades e estatísticas.

## 🔄 Integração com Backend

O aplicativo está preparado para integração com um backend RESTful. Para conectar a um backend real:

1. Configure a URL base da API em `src/services/api.ts`
2. Substitua as funções de mock nas actions por chamadas reais à API
3. Implemente autenticação JWT para requisições seguras

## 🧪 Testes

Execute os testes automatizados:

```bash
npm test
# ou
yarn test
```

## 📱 Build para Produção

### Android
```bash
expo build:android
```

### iOS
```bash
expo build:ios
```

## 📖 Roadmap

Funcionalidades planejadas para próximas versões:

- [ ] Chat em tempo real entre usuários
- [ ] Recomendação de vagas com base em IA
- [ ] Análise de currículo e sugestões de melhoria
- [ ] Preparação para entrevistas com dicas e simulações
- [ ] Integração com mais plataformas profissionais

## 🤝 Contribuição

Contribuições são bem-vindas! Sinta-se à vontade para abrir uma issue ou enviar um pull request.

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-funcionalidade`)
3. Faça commit das alterações (`git commit -m 'Adiciona nova funcionalidade'`)
4. Faça push para a branch (`git push origin feature/nova-funcionalidade`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está licenciado sob a Licença MIT - veja o arquivo [LICENSE](LICENSE) para detalhes.

## 📱 Contato

Para sugestões, dúvidas ou parceiras:

- Email: contato@vagasti.com
- Twitter: [@vagasti](https://twitter.com/vagasti)
- LinkedIn: [VagasTI](https://linkedin.com/company/vagasti)

---

<div align="center">
  <p>Desenvolvido com ❤️ por Sua Equipe</p>
</div>