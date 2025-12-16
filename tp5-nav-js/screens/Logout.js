import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function Logout({ setIsLoggedIn }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Voulez-vous vraiment vous déconnecter ?</Text>
      <Button 
        title="Se déconnecter" 
        onPress={() => setIsLoggedIn(false)}
        color="red"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  text: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    marginBottom: 20 
  }
});