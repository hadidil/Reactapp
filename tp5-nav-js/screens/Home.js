import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function Home({ setColor, setIsLoggedIn }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bienvenue sur l'écran Home !</Text>
      <Button title="Rouge" onPress={() => setColor('red')} />
      <Button title="Bleu" onPress={() => setColor('blue')} />
      <Button title="Vert" onPress={() => setColor('green')} />
      
      {/* Bouton de déconnexion */}
      <View style={styles.logoutButton}>
        <Button 
          title="Se déconnecter" 
          onPress={() => setIsLoggedIn(false)}
          color="red"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center',
    padding: 20 
  },
  title: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    marginBottom: 20 
  },
  logoutButton: {
    marginTop: 40,
    width: '100%'
  }
});