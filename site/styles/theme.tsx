'use client'

import {createTheme} from '@mui/material/styles';

export const theme = createTheme({
  cssVariables: {
    colorSchemeSelector: 'data',
  },
  colorSchemes: {
    light: {
      palette: {
        background: {
          default: '#f8f9fa',
          paper: '#ffffff'
        },
        text: {
          primary: '#212529',
          secondary: '#6c757d'
        }
      }
    },
    dark: {
      palette: {
        background: {
          default: '#121212',
          paper: '#1e1e1e'
        },
        text: {
          primary: '#f8f9fa',
          secondary: '#adb5bd'
        }
      }
    }
  }
})
