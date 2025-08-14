'use client';

import * as React from 'react';
import { useTranslations } from 'next-intl';
import { 
  Box, 
  Container, 
  Typography, 
  Grid,
  Link,
  Stack,
  Divider,
  IconButton,
  useMediaQuery
} from '@mui/material';
import { styled, useTheme } from '@mui/material/styles';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import InstagramIcon from '@mui/icons-material/Instagram';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import LanguageIcon from '@mui/icons-material/Language';

const FooterContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(6, 0),
  backgroundColor: (theme.vars || theme).palette.mode === 'dark'
    ? (theme.vars || theme).palette.grey[900]
    : (theme.vars || theme).palette.grey[200],
}));

const FooterTitle = styled(Typography)(({ theme }) => ({
  fontWeight: 600,
  fontSize: theme.typography.pxToRem(18),
  marginBottom: theme.spacing(2),
}));

const FooterLink = styled(Link)(({ theme }) => ({
  color: (theme.vars || theme).palette.text.secondary,
  textDecoration: 'none',
  '&:hover': {
    color: (theme.vars || theme).palette.primary.main,
    textDecoration: 'none',
  },
}));

const ContactItem = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  marginBottom: theme.spacing(1.5),
  '& .MuiSvgIcon-root': {
    marginRight: theme.spacing(1),
    color: (theme.vars || theme).palette.primary.main,
    fontSize: theme.typography.pxToRem(20),
  },
}));

const SocialIconButton = styled(IconButton)(({ theme }) => ({
  color: (theme.vars || theme).palette.text.secondary,
  '&:hover': {
    color: (theme.vars || theme).palette.primary.main,
    backgroundColor: 'rgba(0, 0, 0, 0.04)',
  },
}));

const Copyright = styled(Typography)(({ theme }) => ({
  marginTop: theme.spacing(4),
  textAlign: 'center',
  color: (theme.vars || theme).palette.text.secondary,
  fontSize: theme.typography.pxToRem(14),
}));

interface AppFooterProps {
  companyName?: string;
  companyDescription?: string;
  contactEmail?: string;
  contactPhone?: string;
  contactAddress?: string;
  copyright?: string;
  socialLinks?: Array<{
    platform: string;
    url: string;
  }>;
  quickLinks?: Array<{
    label: string;
    url: string;
  }>;
}

export default function AppFooter({
  companyName,
  companyDescription,
  contactEmail,
  contactPhone,
  contactAddress,
  copyright,
  socialLinks: configSocialLinks,
  quickLinks: configQuickLinks
}: AppFooterProps) {
  const t = useTranslations('components.AppFooter');
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const currentYear = new Date().getFullYear();

  // Use provided values or fallback to translations
  const displayCompanyName = companyName || t('companyName');
  const displayCompanyDescription = companyDescription || t('companyDescription');
  const displayContactEmail = contactEmail || t('contactEmail');
  const displayContactPhone = contactPhone || t('contactPhone');
  const displayContactAddress = contactAddress || t('contactAddress');
  const displayCopyright = copyright || t('copyright');
  const displayQuickLinksTitle = t('quickLinks');
  const displayContactUsTitle = t('contactUs');

  // Map platform names to icons
  const getPlatformIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'facebook': return <FacebookIcon />;
      case 'twitter': return <TwitterIcon />;
      case 'linkedin': return <LinkedInIcon />;
      case 'github': return <GitHubIcon />;
      case 'instagram': return <InstagramIcon />;
      default: return <LanguageIcon />;
    }
  };

  // Social media links would come from configuration or fallback to defaults
  const socialLinks = configSocialLinks ? 
    configSocialLinks.map(link => ({
      icon: getPlatformIcon(link.platform),
      url: link.url,
      label: link.platform
    })) : [
      { icon: <FacebookIcon />, url: process.env.FACEBOOK_URL || 'https://facebook.com', label: 'Facebook' },
      { icon: <TwitterIcon />, url: process.env.TWITTER_URL || 'https://twitter.com', label: 'Twitter' },
      { icon: <LinkedInIcon />, url: process.env.LINKEDIN_URL || 'https://linkedin.com', label: 'LinkedIn' },
      { icon: <GitHubIcon />, url: process.env.GITHUB_URL || 'https://github.com', label: 'GitHub' },
      { icon: <InstagramIcon />, url: process.env.INSTAGRAM_URL || 'https://instagram.com', label: 'Instagram' }
    ];

  // Quick links would come from configuration or fallback to translations
  const quickLinks = configQuickLinks || [
    { label: t('links.about'), url: '#about' },
    { label: t('links.features'), url: '#features' },
    { label: t('links.pricing'), url: '#pricing' },
    { label: t('links.faq'), url: '#faq' },
    { label: t('links.blog'), url: '#blog' },
    { label: t('links.careers'), url: '#careers' }
  ];

  return (
    <FooterContainer id="contact">
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Company Info */}
          <Grid size={{ xs: 12, md: 4 }}>
            <FooterTitle variant="h6">
              {displayCompanyName}
            </FooterTitle>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              {displayCompanyDescription}
            </Typography>
            
            {/* Social Media Links */}
            <Stack direction="row" spacing={1}>
              {socialLinks.map((social) => (
                <SocialIconButton 
                  key={social.label} 
                  aria-label={social.label}
                  href={social.url}
                  component="a"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.icon}
                </SocialIconButton>
              ))}
            </Stack>
          </Grid>
          
          {/* Quick Links */}
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <FooterTitle variant="h6">
              {displayQuickLinksTitle}
            </FooterTitle>
            <Stack spacing={1}>
              {quickLinks.map((link) => (
                <FooterLink key={link.label} href={link.url}>
                  {link.label}
                </FooterLink>
              ))}
            </Stack>
          </Grid>
          
          {/* Contact Info */}
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <FooterTitle variant="h6">
              {displayContactUsTitle}
            </FooterTitle>
            
            <ContactItem>
              <EmailIcon />
              <FooterLink href={`mailto:${displayContactEmail}`}>
                {displayContactEmail}
              </FooterLink>
            </ContactItem>
            
            <ContactItem>
              <PhoneIcon />
              <FooterLink href={`tel:${displayContactPhone}`}>
                {displayContactPhone}
              </FooterLink>
            </ContactItem>
            
            <ContactItem>
              <LocationOnIcon />
              <Typography variant="body2" color="text.secondary">
                {displayContactAddress}
              </Typography>
            </ContactItem>
          </Grid>
        </Grid>
        
        <Divider sx={{ mt: 4, mb: 4 }} />
        
        <Copyright variant="body2">
          © {currentYear} {displayCompanyName}. {displayCopyright}
        </Copyright>
      </Container>
    </FooterContainer>
  );
}