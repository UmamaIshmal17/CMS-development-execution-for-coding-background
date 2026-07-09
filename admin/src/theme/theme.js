import { createTheme } from '@mui/material/styles';

// A calm, editorial palette distinct from MUI's default blue -
// deep ink navy for structure, a warm amber accent for actions/status.
const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#1F2A44', light: '#3C4A6B', dark: '#131A2C', contrastText: '#fff' },
    secondary: { main: '#C97A2B' },
    background: { default: '#F5F6F8', paper: '#FFFFFF' },
    success: { main: '#2E7D5B' },
    warning: { main: '#C97A2B' },
    error: { main: '#B3452C' },
    text: { primary: '#1A1E2B', secondary: '#5B6478' },
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: '"Inter", "Segoe UI", Roboto, sans-serif',
    h1: { fontWeight: 700 },
    h2: { fontWeight: 700 },
    h6: { fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiButton: { styleOverrides: { root: { borderRadius: 8 } } },
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiAppBar: {
      styleOverrides: { root: { backgroundColor: '#1F2A44' } },
    },
  },
});

export default theme;
