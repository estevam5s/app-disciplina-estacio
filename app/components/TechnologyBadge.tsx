import React, { useState, useEffect } from 'react';
import { styles } from '../estilos/styles';
import { 
  View, 
  Text, 
  Image
} from 'react-native';

// Ícones de tecnologias
const technologyIcons = {
  JavaScript: { uri: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
  React: { uri: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  TypeScript: { uri: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
  CSS: { uri: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
  HTML: { uri: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
  NodeJS: { uri: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
  Python: { uri: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
  Java: { uri: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
  Docker: { uri: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
  Kubernetes: { uri: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg' },
  AWS: { uri: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg' },
  Figma: { uri: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
};

const TechnologyBadge = ({ tech, theme }) => {
  return (
    <View style={[styles.techBadge, { backgroundColor: theme.detailsContainer }]}>
      {technologyIcons[tech] && (
        <Image source={technologyIcons[tech]} style={styles.techIcon} />
      )}
      <Text style={[styles.techText, { color: theme.textDetail }]}>{tech}</Text>
    </View>
  );
};

export default TechnologyBadge;