// src/theme.js
import { extendTheme } from '@chakra-ui/react';

// Defina cores, fontes, espaçamentos, etc.
const theme = extendTheme({
  colors: {
    brand: {
      300: '#fcf0e1',
      400: '#fee8cf',
      300: '#fbc688',
      500: '#f68706', // cor principal
      600: '#0468b7',
      700: '#2596be',
      800: '#dde9f1',
      900: '#63a1d1',
    },
  },
  fonts: {
    heading: `'Inter', sans-serif`,
    body: `'Inter', sans-serif`,
  },
  styles: {
    global: {
      body: {
        bg: '#fdedda',
        color: '#333333',
      },
    },
  },
});

export default theme;
