// theme.js
// Central theme configuration for consistent styling across the application

export const theme = {
  colors: {
    primary: '#0066cc',      // Professional blue - primary actions
    secondary: '#0052a3',    // Darker blue - secondary elements
    background: '#ffffff',   // White - main background
    surface: '#f5f7fa',      // Light blue-gray - surface elements
    border: '#d1d9e6',       // Blue-gray - borders and dividers
    text: '#1a1a1a',         // Near black - primary text
    textSecondary: '#5a6c7d', // Blue-gray - secondary text
    success: '#00875a',      // Professional green - success states
    error: '#de350b',        // Professional red - error states
    warning: '#ff8b00',      // Professional orange - warning states
    handle: '#0066cc',       // Professional blue - connection handles
    nodeBg: '#ffffff',       // White - node background
    nodeHeaderBg: 'linear-gradient(135deg, #0066cc 0%, #004c99 100%)', // Professional blue gradient
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '12px',
    lg: '16px',
    xl: '24px',
    xxl: '32px',
  },
  typography: {
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    fontSize: {
      xs: '11px',
      sm: '12px',
      md: '14px',
      lg: '16px',
      xl: '18px',
    },
    fontWeight: {
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
    lineHeight: {
      tight: 1.2,
      normal: 1.5,
      relaxed: 1.75,
    },
  },
  borderRadius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '16px',
    full: '9999px',
  },
  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
  },
  transitions: {
    fast: '150ms ease-in-out',
    normal: '250ms ease-in-out',
    slow: '350ms ease-in-out',
  },
};
