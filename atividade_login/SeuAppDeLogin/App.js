import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button, Image, Alert, Pressable } from 'react-native';

export default function App() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  const handleLogin = () => {
    Alert.alert("Sucesso", "Login realizado com sucesso!");
  };

  const handleRegistrar = () => {
    Alert.alert("Aguarde", "Tela de Registro em breve!");
  };

  const handleRedefinirSenha = () => {
    Alert.alert("Aguarde", "Tela de redefinição de senha em breve!");
  };

  const isButtonDisabled = email === '' || senha === '';

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
        style={styles.logo}
      />
      <Text style={styles.label}>E-mail</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite seu e-mail"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <Text style={styles.label}>Senha</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite sua senha"
        value={senha}
        onChangeText={setSenha}
        secureTextEntry
      />
      <Button
        title="ENTRAR"
        onPress={handleLogin}
        disabled={isButtonDisabled}
      />
      <Pressable onPress={handleRegistrar}>
        <Text style={styles.link}>Registrar-se</Text>
      </Pressable>
      <Pressable onPress={handleRedefinirSenha}>
        <Text style={styles.link}>Redefinir a Senha</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 40,
  },
  label: {
    alignSelf: 'flex-start',
    marginLeft: '10%',
    marginBottom: 5,
    fontSize: 16,
    color: '#333',
  },
  input: {
    width: '80%',
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 20,
    paddingHorizontal: 15,
    fontSize: 16,
  },
  link: {
    marginTop: 20,
    color: 'blue',
    fontSize: 16,
    textDecorationLine: 'underline',
  },
});