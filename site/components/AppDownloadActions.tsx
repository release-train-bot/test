'use client';

import * as React from 'react';
import { useTranslations } from 'next-intl';
import { 
  Box, 
  Container, 
  Typography, 
  Button,
  Stack,
  Paper,
  useMediaQuery
} from '@mui/material';
import { styled, useTheme } from '@mui/material/styles';
import AppleIcon from '@mui/icons-material/Apple';
import AndroidIcon from '@mui/icons-material/Android';
import GitHubIcon from '@mui/icons-material/GitHub';
import LanguageIcon from '@mui/icons-material/Language';

const SectionContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(8, 0),
  backgroundColor: 'background.default',
}));

const SectionTitle = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  fontSize: theme.typography.pxToRem(32),
  marginBottom: theme.spacing(2),
  textAlign: 'center',
}));

const SectionSubtitle = styled(Typography)(({ theme }) => ({
  fontSize: theme.typography.pxToRem(18),
  color: (theme.vars || theme).palette.text.secondary,
  marginBottom: theme.spacing(6),
  textAlign: 'center',
  maxWidth: '800px',
  marginLeft: 'auto',
  marginRight: 'auto',
}));

const DownloadButton = styled(Button)(({ theme }) => ({
  padding: theme.spacing(1.5, 3),
  borderRadius: theme.shape.borderRadius * 3,
  textTransform: 'none',
  fontSize: theme.typography.pxToRem(16),
  fontWeight: 600,
  display: 'flex',
  alignItems: 'center',
  '& .MuiSvgIcon-root': {
    marginRight: theme.spacing(1),
  },
}));

const PlatformCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: theme.shape.borderRadius * 2,
  textAlign: 'center',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  transition: 'transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out',
  '&:hover': {
    transform: 'translateY(-5px)',
    boxShadow: theme.shadows[10],
  },
}));

const PlatformIcon = styled(Box)(({ theme }) => ({
  fontSize: theme.typography.pxToRem(48),
  marginBottom: theme.spacing(2),
  color: (theme.vars || theme).palette.primary.main,
}));

// Helper function to detect platform
const detectPlatform = (): 'ios' | 'android' | 'desktop' | 'unknown' => {
  if (typeof window === 'undefined') return 'unknown';
  
  const userAgent = window.navigator.userAgent.toLowerCase();
  
  if (/iphone|ipad|ipod/.test(userAgent)) {
    return 'ios';
  } else if (/android/.test(userAgent)) {
    return 'android';
  } else {
    return 'desktop';
  }
};

interface AppDownloadActionsProps {
  title?: string;
  subtitle?: string;
  urls?: {
    appStore: string;
    googlePlay: string;
    github: string;
    web: string;
  };
}

export default function AppDownloadActions({
  title,
  subtitle,
  urls
}: AppDownloadActionsProps) {
  const t = useTranslations('components.AppDownloadActions');
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [platform, setPlatform] = React.useState<'ios' | 'android' | 'desktop' | 'unknown'>('unknown');
  
  React.useEffect(() => {
    setPlatform(detectPlatform());
  }, []);

  // Use provided values or fallback to translations and environment variables
  const displayTitle = title || t('title');
  const displaySubtitle = subtitle || t('subtitle');
  
  // These URLs would come from configuration
  const downloadUrls = urls || {
    appStore: process.env.APP_STORE_URL || 'https://apps.apple.com',
    googlePlay: process.env.GOOGLE_PLAY_URL || 'https://play.google.com',
    github: process.env.GITHUB_URL || 'https://github.com',
    web: process.env.WEB_APP_URL || 'https://app.example.com',
  };

  // Recommended download based on platform
  const getPrimaryDownload = () => {
    switch (platform) {
      case 'ios':
        return (
          <DownloadButton 
            variant="contained" 
            color="primary" 
            fullWidth
            href={downloadUrls.appStore}
            startIcon={<AppleIcon />}
          >
            {t('downloadFromAppStore')}
          </DownloadButton>
        );
      case 'android':
        return (
          <DownloadButton 
            variant="contained" 
            color="primary" 
            fullWidth
            href={downloadUrls.googlePlay}
            startIcon={<AndroidIcon />}
          >
            {t('downloadFromGooglePlay')}
          </DownloadButton>
        );
      case 'desktop':
        return (
          <DownloadButton 
            variant="contained" 
            color="primary" 
            fullWidth
            href={downloadUrls.github}
            startIcon={<GitHubIcon />}
          >
            {t('downloadFromGithub')}
          </DownloadButton>
        );
      default:
        return (
          <DownloadButton 
            variant="contained" 
            color="primary" 
            fullWidth
            href={downloadUrls.web}
            startIcon={<LanguageIcon />}
          >
            {t('openInBrowser')}
          </DownloadButton>
        );
    }
  };

  return (
    <SectionContainer id="download">
      <Container maxWidth="lg">
        <SectionTitle variant="h2">
          {displayTitle}
        </SectionTitle>
        <SectionSubtitle variant="body1">
          {displaySubtitle}
        </SectionSubtitle>
        
        {/* Primary download action based on detected platform */}
        <Box sx={{ mb: 6, maxWidth: 400, mx: 'auto' }}>
          {getPrimaryDownload()}
        </Box>
        
        {/* All platform options */}
        <Typography 
          variant="h6" 
          sx={{ 
            textAlign: 'center', 
            mb: 4, 
            color: 'text.secondary',
            fontWeight: 500
          }}
        >
          {t('allPlatforms')}
        </Typography>
        
        <Stack 
          direction={isMobile ? 'column' : 'row'} 
          spacing={3}
          justifyContent="center"
        >
          {/* iOS */}
          <Box sx={{ flex: 1, maxWidth: isMobile ? '100%' : 250 }}>
            <PlatformCard elevation={3}>
              <Box>
                <PlatformIcon>
                  <AppleIcon fontSize="inherit" />
                </PlatformIcon>
                <Typography variant="h6" gutterBottom>
                  {t('ios')}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                  {t('iosDescription')}
                </Typography>
              </Box>
              <DownloadButton 
                variant="outlined" 
                color="primary" 
                fullWidth
                href={downloadUrls.appStore}
              >
                {t('appStore')}
              </DownloadButton>
            </PlatformCard>
          </Box>
          
          {/* Android */}
          <Box sx={{ flex: 1, maxWidth: isMobile ? '100%' : 250 }}>
            <PlatformCard elevation={3}>
              <Box>
                <PlatformIcon>
                  <AndroidIcon fontSize="inherit" />
                </PlatformIcon>
                <Typography variant="h6" gutterBottom>
                  {t('android')}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                  {t('androidDescription')}
                </Typography>
              </Box>
              <DownloadButton 
                variant="outlined" 
                color="primary" 
                fullWidth
                href={downloadUrls.googlePlay}
              >
                {t('googlePlay')}
              </DownloadButton>
            </PlatformCard>
          </Box>
          
          {/* Desktop */}
          <Box sx={{ flex: 1, maxWidth: isMobile ? '100%' : 250 }}>
            <PlatformCard elevation={3}>
              <Box>
                <PlatformIcon>
                  <GitHubIcon fontSize="inherit" />
                </PlatformIcon>
                <Typography variant="h6" gutterBottom>
                  {t('desktop')}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                  {t('desktopDescription')}
                </Typography>
              </Box>
              <DownloadButton 
                variant="outlined" 
                color="primary" 
                fullWidth
                href={downloadUrls.github}
              >
                {t('github')}
              </DownloadButton>
            </PlatformCard>
          </Box>
          
          {/* Web */}
          <Box sx={{ flex: 1, maxWidth: isMobile ? '100%' : 250 }}>
            <PlatformCard elevation={3}>
              <Box>
                <PlatformIcon>
                  <LanguageIcon fontSize="inherit" />
                </PlatformIcon>
                <Typography variant="h6" gutterBottom>
                  {t('web')}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                  {t('webDescription')}
                </Typography>
              </Box>
              <DownloadButton 
                variant="outlined" 
                color="primary" 
                fullWidth
                href={downloadUrls.web}
              >
                {t('openWeb')}
              </DownloadButton>
            </PlatformCard>
          </Box>
        </Stack>
      </Container>
    </SectionContainer>
  );
}