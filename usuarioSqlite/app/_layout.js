
import { Stack } from "expo-router";

export default function RootLayout() {
    return (

        <Stack>

        <Stack.Screen 
        name="(tabs)"
        options={{ headerShown: false, title: "Usuarios" }}
        />

        <Stack.Screen
        name="detalle"
        options={{title:"Detalle del usuario", headerBackTitle:"Usuarios"}}
        />

        <Stack.Screen
        name="actualiza"
        options={{title:"Cambios del usuario", headerBackTitle:"Regresar"}}
        />

        </Stack>
    );
}
