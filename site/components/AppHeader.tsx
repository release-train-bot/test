'use client';

import * as React from 'react';
import { useTranslations } from 'next-intl';
import { 
  AppBar, 
  Box, 
  Container, 
  Toolbar, 
  Typography, 
  Button, 
  IconButton,
  Menu,
  MenuItem,
  useMediaQuery
} from '@mui/material';
import { styled, useTheme, useColorScheme } from '@mui/material/styles';
import MenuIcon from '@mui/icons-material/Menu';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';

const StyledToolbar = styled(Toolbar)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  padding: theme.spacing(1, 2),
}));

const LogoText = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  letterSpacing: '.1rem',
  color: (theme.vars || theme).palette.primary.main,
  textDecoration: 'none',
}));

interface AppHeaderProps {
  appName?: string;
  navItems?: Array<{
    label: string;
    href: string;
  }>;
}

export default function AppHeader({ appName, navItems: configNavItems }: AppHeaderProps) {
  const t = useTranslations('components.AppHeader');
  const theme = useTheme();
  const { mode, setMode } = useColorScheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [anchorElNav, setAnchorElNav] = React.useState<null | HTMLElement>(null);

  const handleOpenNavMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };
  
  const toggleTheme = () => {
    setMode(mode === 'light' ? 'dark' : 'light');
  };

  // Use provided navItems or fallback to translations
  const navItems = configNavItems || [
    { label: t('features'), href: '#features' },
    { label: t('faq'), href: '#faq' },
    { label: t('contact'), href: '#contact' }
  ];
  
  // Use provided appName or fallback to translation
  const displayAppName = appName || t('appName');

  return (
    <AppBar position="sticky" color="default" elevation={0}>
      <Container maxWidth="xl">
        <StyledToolbar disableGutters>
          {/* Logo */}
          <LogoText variant="h6" component="div">
            {displayAppName}
          </LogoText>

          {/* Mobile menu */}
          {isMobile ? (
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <IconButton 
                onClick={toggleTheme} 
                color="inherit"
                aria-label="toggle theme"
                title={mode === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
                sx={{ mr: 1 }}
              >
                {mode === 'light' ? <DarkModeOutlinedIcon /> : <LightModeIcon />}
              </IconButton>
              <IconButton
                size="large"
                aria-label="menu"
                aria-controls="menu-appbar"
                aria-haspopup="true"
                onClick={handleOpenNavMenu}
                color="inherit"
              >
                <MenuIcon />
              </IconButton>
              <Menu
                id="menu-appbar"
                anchorEl={anchorElNav}
                anchorOrigin={{
                  vertical: 'bottom',
                  horizontal: 'right',
                }}
                keepMounted
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
                open={Boolean(anchorElNav)}
                onClose={handleCloseNavMenu}
              >
                {navItems.map((item) => (
                  <MenuItem key={item.label} onClick={handleCloseNavMenu}>
                    <Typography textAlign="center">
                      <a href={item.href} style={{ textDecoration: 'none', color: 'inherit' }}>
                        {item.label}
                      </a>
                    </Typography>
                  </MenuItem>
                ))}
              </Menu>
            </Box>
          ) : (
            /* Desktop menu */
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              {navItems.map((item) => (
                <Button
                  key={item.label}
                  href={item.href}
                  sx={{ mx: 1 }}
                >
                  {item.label}
                </Button>
              ))}
              <Box sx={{ ml: 2 }}>
                <IconButton 
                  onClick={toggleTheme} 
                  color="inherit"
                  aria-label="toggle theme"
                  title={mode === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
                >
                  {mode === 'light' ? <DarkModeOutlinedIcon /> : <LightModeIcon />}
                </IconButton>
              </Box>
            </Box>
          )}
        </StyledToolbar>
      </Container>
    </AppBar>
  );
}