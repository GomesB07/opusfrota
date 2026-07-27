import { Stack } from "expo-router";
import "global.css"
import { ThemeProvider } from "@/theme/ThemeProvider";
import { useColorScheme } from "react-native";
import {StatusBar} from 'expo-status-bar'
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import ModalCustom from "@/components/modalCustom";


const StackLayout = () => {
    const colorScheme = useColorScheme()
    

    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <ThemeProvider name="brand">
                <Stack screenOptions={{headerShown: false}}>
                    <Stack.Screen name="(tabs)" />
                </Stack>
                <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} animated />
            </ThemeProvider>
        </GestureHandlerRootView>
    )
}

export default StackLayout