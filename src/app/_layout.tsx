import { Stack } from "expo-router";
import "global.css"
import { ThemeProvider } from "@/theme/ThemeProvider";
import { useColorScheme } from "react-native";
import {StatusBar} from 'expo-status-bar'
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export const unstable_settings = {
    // anchor: '(tabs)'
    anchor: 'loginAndRegister/index'
}


const StackLayout = () => {
    const colorScheme = useColorScheme()
    

    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <ThemeProvider name="brand">
                <Stack screenOptions={{headerShown: false}}>
                    <Stack.Screen name="(tabs)" />
                    <Stack.Screen 
                        name="modal"
                        options={{
                            presentation: 'formSheet',
                            sheetCornerRadius: 25,
                        }}
                    />

                    <Stack.Screen name="loginAndRegister" />
                </Stack>
                <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} animated />
            </ThemeProvider>
        </GestureHandlerRootView>
    )
}

export default StackLayout