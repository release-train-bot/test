import * as React from 'react';
import { Box } from '@mui/material';
import AppHeader from '@/components/AppHeader';
import AppHero from '@/components/AppHero';
import AppDownloadActions from '@/components/AppDownloadActions';
import AppFeatures from '@/components/AppFeatures';
import AppFAQ from '@/components/AppFAQ';
import AppFooter from '@/components/AppFooter';
import { getLandingPageConfig } from '@/config/landingPageConfig';

/**
 * Landing Page
 * 
 * This is the main landing page for the application. It includes:
 * - Header with navigation and theme switch
 * - Hero section with title and description
 * - Download actions with platform-specific buttons
 * - Features/benefits section
 * - FAQ section
 * - Footer with contact and social media links
 * 
 * The content of the page can be customized by setting the LANDING_PAGE_CONFIG
 * environment variable with a JSON string that overrides the default configuration.
 */
export default function Page() {
  // Load configuration from environment variable or use defaults
  const config = getLandingPageConfig();

  return (
    <Box>
      {/* Header with navigation and theme switch */}
      <AppHeader 
        appName={config.header.appName}
        navItems={config.header.navItems}
      />
      
      {/* Hero section with title and description */}
      <AppHero 
        title={config.hero.title}
        subtitle={config.hero.subtitle}
        primaryAction={config.hero.primaryAction}
        secondaryAction={config.hero.secondaryAction}
        image={config.hero.image}
      />
      
      {/* Download actions with platform-specific buttons */}
      <AppDownloadActions 
        title={config.downloadActions.title}
        subtitle={config.downloadActions.subtitle}
        urls={config.downloadActions.urls}
      />
      
      {/* Features/benefits section */}
      <AppFeatures 
        title={config.features.title}
        subtitle={config.features.subtitle}
        features={config.features.items}
      />
      
      {/* FAQ section */}
      <AppFAQ 
        title={config.faq.title}
        subtitle={config.faq.subtitle}
        faqs={config.faq.items}
      />
      
      {/* Footer with contact and social media */}
      <AppFooter 
        companyName={config.footer.companyName}
        companyDescription={config.footer.companyDescription}
        contactEmail={config.footer.contactEmail}
        contactPhone={config.footer.contactPhone}
        contactAddress={config.footer.contactAddress}
        copyright={config.footer.copyright}
        socialLinks={config.footer.socialLinks}
        quickLinks={config.footer.quickLinks}
      />
      
      {/* Link to client page (hidden) */}
      <Box sx={{ display: 'none' }}>
        <a href='client'>Client</a>
      </Box>
    </Box>
  );
}
