
import React, { useState, useCallback } from "react";

import {
    View,
    Text,
    FlatList,
    Button,
    StyleSheet,
    Alert
} from "react-native";

import { useFocusEffect } from "expo-router";

import {
    consultarUsuarios,
    eliminarUsuario
} from "../services/usuariosService";

export default function ConsultaUsuariosScreen() {

    const [usuarios, setUsuarios] = useState([]);

    // Cargar usuarios al entrar a la pantalla
    const cargarUsuarios = async () => {
        const datos = await consultarUsuarios();
        setUsuarios(datos);
    };

    useFocusEffect(
        useCallback(() => {
            cargarUsuarios();
        }, [])
    );

    // Eliminar usuario
    const borrarUsuario = async (id) => {

        try {
            await eliminarUsuario(id);
            await cargarUsuarios();

            Alert.alert("Éxito", "Usuario eliminado");

        } catch (error) {
            Alert.alert("Error", error.message);
        }
    };

    return (
        <View style={styles.container}>

            <Text style={styles.titulo}>
                Consulta de usuarios
            </Text>

            <FlatList
                data={usuarios}
                keyExtractor={(item) => item.id}
                ListEmptyComponent={
                    <Text style={styles.vacio}>
                        No hay usuarios registrados
                    </Text>
                }
                renderItem={({ item }) => (

                    <View style={styles.tarjeta}>

                        <Text style={styles.nombre}>
                            Nombre: {item.nombre}
                        </Text>

                        <Text>
                            Edad: {item.edad}
                        </Text>

                        <Button
                            title="Eliminar"
                            color="red"
                            onPress={() => borrarUsuario(item.id)}
                        />

                    </View>

                )}
            />

        </View>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        padding: 20,
        backgroundColor: "#fff"
    },

    titulo: {
        fontSize: 24,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 20
    },

    tarjeta: {
        padding: 15,
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        marginBottom: 10
    },

    nombre: {
        fontWeight: "bold",
        fontSize: 16
    },

    vacio: {
        textAlign: "center",
        marginTop: 30
    }

});
