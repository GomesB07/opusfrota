import React from 'react'
import {useColorScheme} from 'react-native'
import { VariableContextProvider } from 'nativewind'


export const themes = {
    brand: {
        light: {
            '--color-background': '#dddddd',
            '--color-primary': '#6366F1',
            '--color-error': '#EF4444',
            '--color-success': '#21C55E',
            '--color-text-cancel': '#8E0707',
            '--color-text-primary': '#2D2D2D',
            '--color-text-secondary': '#E8E8E8',
            '--color-icons-primary': '#2D2D2D',
            '--color-icons-secondary': '#474556',
            '--color-icons-tabbar': '#E8E8E8',
            '--color-border-gray': '#464646',
            '--color-text-icons': '#E8E8E8',
            '--color-background-input': '#0D0D17',
            '--color-background-view-login': '#1C1A25'
        },
        dark: {
            '--color-background': '#181818',
            '--color-primary': '#6366F1',
            '--color-error': '#EF4444',
            '--color-success': '#21C55E',
            '--color-text-cancel': '#8E0707',
            '--color-text-primary': '#E8E8E8',
            '--color-text-secondary': '#2D2D2D',
            '--color-icons-primary': '#E8E8E8',
            '--color-icons-secondary': '#474556',
            '--color-icons-tabbar': '#E8E8E8',
            '--color-border-gray': '#464646',
            '--color-text-icons': '#E8E8E8',
            '--color-background-input': '#0D0D17',
            '--color-background-view-login': '#1C1A25'
        }
    }
}

type ThemeProviderProps = {
    name: keyof typeof themes,
    children: React.ReactNode
}

export function ThemeProvider({name, children}: ThemeProviderProps) {
  const colorScheme = useColorScheme() === 'light' ? 'light' : 'dark';

  ColorIconsTheme(name)

  return (
    <VariableContextProvider value={themes[name][colorScheme]}>
        {children}
    </VariableContextProvider>
  );
}

export const ColorIconsTheme = (name?: keyof typeof themes) => {
    const colorScheme = useColorScheme() === 'light' ? 'light' : 'dark';

    if (!name) {
        name = 'brand'
    }

    return themes[name][colorScheme]['--color-icons-primary'];
}