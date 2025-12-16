import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
export default function Login({ setIsLoggedIn }) {
 const [username, setUsername] = useState('');
 const [password, setPassword] = useState('');
 const handleLogin = () => {
 // Exemple simple : login si username et password non vides
 if (username.trim() && password.trim()) {
 setIsLoggedIn(true); // changement de l'état → navigation conditionnelle
 Alert.alert('Connexion réussie', `Bienvenue ${username} !`);
 } else {
 Alert.alert('Erreur', 'Veuillez remplir tous les champs.');
 }
 };
 return (
 <View style={styles.container}>
 <Text style={styles.title}>Connexion</Text>
 <TextInput
 style={styles.input}
 placeholder="Nom d'utilisateur"
 value={username}
 onChangeText={setUsername}
 />
 <TextInput
 style={styles.input}
 placeholder="Mot de passe"
 secureTextEntry
 value={password}
 onChangeText={setPassword}
 />
 <Button title="Se connecter" onPress={handleLogin} />
 </View>
 );
}
const styles = StyleSheet.create({
 container: {
 flex: 1,
 justifyContent: 'center',
 alignItems: 'center',
 padding: 20,
 backgroundColor: '#f2f2f2',
 },
 title: {
 fontSize: 24,
 fontWeight: 'bold',
 marginBottom: 20,
 },
 input: {
 width: '100%',
 borderWidth: 1,
 borderColor: '#ccc',
 padding: 10,
 marginBottom: 15,
 borderRadius: 5,
 backgroundColor: '#fff',
 },
});