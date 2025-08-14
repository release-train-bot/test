import * as React from 'react';
import {Box} from '@mui/material';
import {getLandingPageConfig} from '@/config/landingPageConfig';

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
        </Box>
    );
}
