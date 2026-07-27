import React from 'react'
import {useColorScheme} from 'react-native'
import { VariableContextProvider, styled } from 'nativewind'

import Feather from '@react-native-vector-icons/feather'
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons'


const iconsColors = () => {
    light: {

    }

}



export const themes = {
    brand: {
        light: {
            '--color-background': '#dddddd',
            '--color-primary': '#6366F1',
            '--color-error': '#EF4444',
            '--color-success': '#21C55E',
            '--color-text-cancel': '#8E0707',
            '--color-text-primary': '#E8E8E8'
        },
        dark: {
            '--color-background': '#181818',
            '--color-primary': '#6366F1',
            '--color-error': '#EF4444',
            '--color-success': '#21C55E',
            '--color-text-cancel': '#8E0707',
            '--color-text-primary': '#E8E8E8'
        }
    }
}


type ThemeProviderProps = {
    name: keyof typeof themes,
    children: React.ReactNode
}

export function ThemeProvider({name, children}: ThemeProviderProps) {
  const colorScheme = useColorScheme() === 'light' ? 'light' : 'dark';
 
  return (
    <VariableContextProvider value={themes[name][colorScheme]}>
        {/* <StyledFeather> */}
            {children}
        {/* </StyledFeather> */}
    </VariableContextProvider>
  );
}