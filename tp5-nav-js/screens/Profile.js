import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function Profile({ color, setIsLoggedIn }) {
  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color }]}>Écran Profil</Text>
      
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
    marginBottom: 40
  },
  logoutButton: {
    width: '100%'
  }
});