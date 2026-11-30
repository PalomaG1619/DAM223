
import React, { useState, useRef } from 'react';
import {View,SafeAreaView,Text,TextInput,Pressable,StyleSheet,Alert,Keyboard} from 'react-native';

import { registrarUsuario } from '../services/usuariosService';

export default function AltaUsuariosScreen() {
  const [nombre, setNombre] = useState('');
  const [edad, setEdad] = useState('');

  const nombreRef = useRef(null);
  const edadRef = useRef(null);

  
  const guardar = async () => {
   try {
      Keyboard.dismiss();

      await registrarUsuario(nombre, edad);

      setNombre('');
      setEdad('');

      nombreRef.current?.blur();
      edadRef.current?.blur();
      Keyboard.dismiss();

      Alert.alert(
        'Éxito',
        'Usuario registrado correctamente'
      );

    } catch (error) {
      Keyboard.dismiss();
      Alert.alert('Error', error.message);
   }

};


  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>

        <Text style={styles.titulo}>
          Registro de Usuarios
        </Text>

        <TextInput
          ref={nombreRef}
          style={styles.input}
          placeholder="Nombre del usuario"
          value={nombre}
          onChangeText={setNombre}
        />

        <TextInput
          ref={edadRef}
          style={styles.input}
          placeholder="Edad del usuario"
          keyboardType="number-pad"
          value={edad}
          onChangeText={(texto) => setEdad(texto.replace(/[^0-9]/g, ''))}
        />

        <Pressable
          style={styles.boton}
          onPress={guardar}
        >
          <Text style={styles.textoBoton}>
            Agregar Usuario
          </Text>
        </Pressable>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  card: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    padding: 25,
    borderRadius: 15,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25,
    color: '#1F2937',
  },

  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 18,
    backgroundColor: '#F9FAFB',
    fontSize: 16,
  },

  boton: {
    backgroundColor: '#29bb0c',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },

  textoBoton: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },

});
