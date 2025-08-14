'use client';

import * as React from 'react';
import { useTranslations } from 'next-intl';
import { 
  Box, 
  Container, 
  Typography, 
  Button,
  Stack,
  useMediaQuery
} from '@mui/material';
import { styled, useTheme } from '@mui/material/styles';

const HeroContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(8, 0, 6),
  background: (theme.vars || theme).palette.mode === 'dark' 
    ? `linear-gradient(to bottom right, ${(theme.vars || theme).palette.background.default}, ${(theme.vars || theme).palette.background.paper})` 
    : `linear-gradient(to bottom right, ${(theme.vars || theme).palette.background.default}, ${(theme.vars || theme).palette.background.paper})`,
  borderRadius: theme.shape.borderRadius,
  marginTop: theme.spacing(2),
}));

const HeroTitle = styled(Typography)(({ theme }) => ({
  fontWeight: 800,
  fontSize: theme.typography.pxToRem(48),
  lineHeight: 1.2,
  marginBottom: theme.spacing(2),
  [theme.breakpoints.down('md')]: {
    fontSize: theme.typography.pxToRem(36),
  },
}));

const HeroSubtitle = styled(Typography)(({ theme }) => ({
  fontSize: theme.typography.pxToRem(20),
  lineHeight: 1.5,
  color: (theme.vars || theme).palette.text.secondary,
  marginBottom: theme.spacing(4),
  maxWidth: '800px',
  [theme.breakpoints.down('md')]: {
    fontSize: theme.typography.pxToRem(18),
  },
}));

const ActionButton = styled(Button)(({ theme }) => ({
  padding: theme.spacing(1, 4),
  fontWeight: 600,
  borderRadius: theme.shape.borderRadius * 5,
  textTransform: 'none',
  fontSize: theme.typography.pxToRem(16),
}));

interface AppHeroProps {
  title?: string;
  subtitle?: string;
  primaryAction?: {
    label: string;
    href: string;
  };
  secondaryAction?: {
    label: string;
    href: string;
  };
  image?: string;
}

export default function AppHero({
  title,
  subtitle,
  primaryAction,
  secondaryAction,
  image
}: AppHeroProps) {
  const t = useTranslations('components.AppHero');
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  // Use provided values or fallback to translations
  const displayTitle = title || t('title');
  const displaySubtitle = subtitle || t('subtitle');
  const displayPrimaryAction = primaryAction || {
    label: t('primaryAction'),
    href: '#download'
  };
  const displaySecondaryAction = secondaryAction || {
    label: t('secondaryAction'),
    href: '#features'
  };

  return (
    <HeroContainer>
      <Container maxWidth="lg">
        <Stack 
          direction={isMobile ? 'column' : 'row'} 
          spacing={4} 
          alignItems="center"
          justifyContent="space-between"
        >
          <Box sx={{ flex: 1, textAlign: isMobile ? 'center' : 'left' }}>
            <HeroTitle variant="h1">
              {displayTitle}
            </HeroTitle>
            <HeroSubtitle variant="h2">
              {displaySubtitle}
            </HeroSubtitle>
            <Stack 
              direction={isMobile ? 'column' : 'row'} 
              spacing={2}
              justifyContent={isMobile ? 'center' : 'flex-start'}
            >
              <ActionButton 
                variant="contained" 
                color="primary" 
                href={displayPrimaryAction.href}
              >
                {displayPrimaryAction.label}
              </ActionButton>
              <ActionButton 
                variant="outlined" 
                color="primary" 
                href={displaySecondaryAction.href}
              >
                {displaySecondaryAction.label}
              </ActionButton>
            </Stack>
          </Box>
          
          {/* Placeholder for hero image */}
          <Box 
            sx={{ 
              flex: 1, 
              display: 'flex', 
              justifyContent: 'center',
              alignItems: 'center',
              minHeight: 300,
              mt: isMobile ? 4 : 0
            }}
          >
            <Box 
              sx={{ 
                width: '100%', 
                maxWidth: 400, 
                height: 300, 
                backgroundColor: 'rgba(0,0,0,0.05)',
                borderRadius: 2,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center'
              }}
            >
              <Typography variant="body2" color="text.secondary">
                {t('imagePlaceholder')}
              </Typography>
            </Box>
          </Box>
        </Stack>
      </Container>
    </HeroContainer>
  );
}