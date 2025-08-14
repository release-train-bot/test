'use client';

import * as React from 'react';
import { useTranslations } from 'next-intl';
import { 
  Box, 
  Container, 
  Typography, 
  Grid,
  Paper,
  useMediaQuery
} from '@mui/material';
import { styled, useTheme } from '@mui/material/styles';
import DevicesIcon from '@mui/icons-material/Devices';
import SecurityIcon from '@mui/icons-material/Security';
import SpeedIcon from '@mui/icons-material/Speed';
import CloudSyncIcon from '@mui/icons-material/CloudSync';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';
import PaletteIcon from '@mui/icons-material/Palette';

const SectionContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(10, 0),
}));

const SectionTitle = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  fontSize: theme.typography.pxToRem(32),
  marginBottom: theme.spacing(1),
  textAlign: 'center',
}));

const SectionSubtitle = styled(Typography)(({ theme }) => ({
  fontSize: theme.typography.pxToRem(18),
  color: (theme.vars || theme).palette.text.secondary,
  marginBottom: theme.spacing(8),
  textAlign: 'center',
  maxWidth: '800px',
  marginLeft: 'auto',
  marginRight: 'auto',
}));

const FeatureCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  height: '100%',
  borderRadius: theme.shape.borderRadius * 2,
  transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
  '&:hover': {
    transform: 'translateY(-5px)',
    boxShadow: theme.shadows[8],
  },
}));

const FeatureIcon = styled(Box)(({ theme }) => ({
  fontSize: theme.typography.pxToRem(40),
  marginBottom: theme.spacing(2),
  color: (theme.vars || theme).palette.primary.main,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

const FeatureTitle = styled(Typography)(({ theme }) => ({
  fontWeight: 600,
  fontSize: theme.typography.pxToRem(20),
  marginBottom: theme.spacing(1),
}));

const FeatureDescription = styled(Typography)(({ theme }) => ({
  color: (theme.vars || theme).palette.text.secondary,
}));

// Map of feature icons
const featureIcons: Record<string, React.ReactNode> = {
  crossPlatform: <DevicesIcon fontSize="inherit" />,
  security: <SecurityIcon fontSize="inherit" />,
  performance: <SpeedIcon fontSize="inherit" />,
  sync: <CloudSyncIcon fontSize="inherit" />,
  notifications: <NotificationsActiveIcon fontSize="inherit" />,
  customization: <PaletteIcon fontSize="inherit" />
};

interface AppFeaturesProps {
  title?: string;
  subtitle?: string;
  features?: Array<{
    id: string;
    title: string;
    description: string;
    icon?: string;
  }>;
}

export default function AppFeatures({
  title,
  subtitle,
  features: configFeatures
}: AppFeaturesProps) {
  const t = useTranslations('components.AppFeatures');
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  // Use provided values or fallback to translations
  const displayTitle = title || t('title');
  const displaySubtitle = subtitle || t('subtitle');
  
  // Features would come from configuration or fallback to translations
  const features = configFeatures || [
    {
      id: 'crossPlatform',
      title: t('features.crossPlatform.title'),
      description: t('features.crossPlatform.description')
    },
    {
      id: 'security',
      title: t('features.security.title'),
      description: t('features.security.description')
    },
    {
      id: 'performance',
      title: t('features.performance.title'),
      description: t('features.performance.description')
    },
    {
      id: 'sync',
      title: t('features.sync.title'),
      description: t('features.sync.description')
    },
    {
      id: 'notifications',
      title: t('features.notifications.title'),
      description: t('features.notifications.description')
    },
    {
      id: 'customization',
      title: t('features.customization.title'),
      description: t('features.customization.description')
    }
  ];

  return (
    <SectionContainer id="features">
      <Container maxWidth="lg">
        <SectionTitle variant="h2">
          {displayTitle}
        </SectionTitle>
        <SectionSubtitle variant="body1">
          {displaySubtitle}
        </SectionSubtitle>
        
        <Grid container spacing={4}>
          {features.map((feature) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={feature.id}>
              <FeatureCard elevation={2}>
                <FeatureIcon>
                  {featureIcons[feature.id]}
                </FeatureIcon>
                <FeatureTitle variant="h6">
                  {feature.title}
                </FeatureTitle>
                <FeatureDescription variant="body2">
                  {feature.description}
                </FeatureDescription>
              </FeatureCard>
            </Grid>
          ))}
        </Grid>
      </Container>
    </SectionContainer>
  );
}