/**
 * Landing page configuration
 * 
 * This configuration can be overridden by providing a JSON string in the
 * LANDING_PAGE_CONFIG environment variable.
 */

export interface LandingPageConfig {
  header: {
    appName: string;
    navItems: Array<{
      label: string;
      href: string;
    }>;
  };
  hero: {
    title: string;
    subtitle: string;
    primaryAction: {
      label: string;
      href: string;
    };
    secondaryAction: {
      label: string;
      href: string;
    };
    image?: string;
  };
  downloadActions: {
    title: string;
    subtitle: string;
    urls: {
      appStore: string;
      googlePlay: string;
      github: string;
      web: string;
    };
  };
  features: {
    title: string;
    subtitle: string;
    items: Array<{
      id: string;
      title: string;
      description: string;
      icon: string;
    }>;
  };
  faq: {
    title: string;
    subtitle: string;
    items: Array<{
      id: string;
      question: string;
      answer: string;
    }>;
  };
  footer: {
    companyName: string;
    companyDescription: string;
    contactEmail: string;
    contactPhone: string;
    contactAddress: string;
    copyright: string;
    socialLinks: Array<{
      platform: string;
      url: string;
    }>;
    quickLinks: Array<{
      label: string;
      url: string;
    }>;
  };
}

// Default configuration
export const defaultConfig: LandingPageConfig = {
  header: {
    appName: 'AppName',
    navItems: [
      { label: 'Features', href: '#features' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Contact', href: '#contact' }
    ]
  },
  hero: {
    title: 'Your All-in-One Solution',
    subtitle: 'A powerful platform that works seamlessly across mobile, web, and desktop. Simplify your workflow and boost productivity.',
    primaryAction: {
      label: 'Get Started',
      href: '#download'
    },
    secondaryAction: {
      label: 'Learn More',
      href: '#features'
    }
  },
  downloadActions: {
    title: 'Download Now',
    subtitle: 'Available on all your favorite platforms. Download and start using our app today.',
    urls: {
      appStore: 'https://apps.apple.com',
      googlePlay: 'https://play.google.com',
      github: 'https://github.com',
      web: 'https://app.example.com'
    }
  },
  features: {
    title: 'Key Features',
    subtitle: 'Discover what makes our platform stand out from the competition',
    items: [
      {
        id: 'crossPlatform',
        title: 'Cross-Platform',
        description: 'Use our app on any device - mobile, desktop, or web. Your data syncs seamlessly across all platforms.',
        icon: 'devices'
      },
      {
        id: 'security',
        title: 'Advanced Security',
        description: 'Your data is protected with end-to-end encryption and advanced security protocols.',
        icon: 'security'
      },
      {
        id: 'performance',
        title: 'Lightning Fast',
        description: 'Optimized for speed and efficiency, our app performs flawlessly even with large datasets.',
        icon: 'speed'
      },
      {
        id: 'sync',
        title: 'Cloud Sync',
        description: 'All your data is automatically backed up and synced across all your devices.',
        icon: 'cloudSync'
      },
      {
        id: 'notifications',
        title: 'Smart Notifications',
        description: 'Stay updated with intelligent notifications that matter to you.',
        icon: 'notifications'
      },
      {
        id: 'customization',
        title: 'Customizable',
        description: 'Personalize the app to match your workflow and preferences.',
        icon: 'palette'
      }
    ]
  },
  faq: {
    title: 'Frequently Asked Questions',
    subtitle: 'Find answers to common questions about our platform',
    items: [
      {
        id: 'pricing',
        question: 'What are the pricing options?',
        answer: 'We offer flexible pricing plans including a free tier for basic usage, a premium plan for advanced features, and an enterprise plan for large organizations. All plans come with a 14-day free trial.'
      },
      {
        id: 'dataPrivacy',
        question: 'How is my data protected?',
        answer: 'We take data privacy seriously. All data is encrypted both in transit and at rest. We never share your information with third parties without your explicit consent, and you can export or delete your data at any time.'
      },
      {
        id: 'compatibility',
        question: 'Which platforms are supported?',
        answer: 'Our app works on iOS, Android, Windows, macOS, Linux, and all modern web browsers. We\'re constantly expanding our platform support to ensure you can use our app wherever you are.'
      },
      {
        id: 'updates',
        question: 'How often do you release updates?',
        answer: 'We release major feature updates quarterly, with smaller improvements and bug fixes released monthly. All updates are free for existing users and are automatically applied to ensure you always have the latest version.'
      },
      {
        id: 'offline',
        question: 'Can I use the app offline?',
        answer: 'Yes, our mobile and desktop apps support offline mode. You can continue working without an internet connection, and your changes will automatically sync when you\'re back online.'
      },
      {
        id: 'support',
        question: 'How can I get support?',
        answer: 'We offer 24/7 support through chat, email, and our community forum. Premium and enterprise customers also get access to dedicated support representatives and priority response times.'
      }
    ]
  },
  footer: {
    companyName: 'AppName',
    companyDescription: 'We build innovative software solutions that help businesses and individuals work more efficiently across all platforms.',
    contactEmail: 'info@appname.com',
    contactPhone: '+1 (555) 123-4567',
    contactAddress: '123 Tech Street, San Francisco, CA 94107, USA',
    copyright: 'All rights reserved.',
    socialLinks: [
      { platform: 'facebook', url: 'https://facebook.com' },
      { platform: 'twitter', url: 'https://twitter.com' },
      { platform: 'linkedin', url: 'https://linkedin.com' },
      { platform: 'github', url: 'https://github.com' },
      { platform: 'instagram', url: 'https://instagram.com' }
    ],
    quickLinks: [
      { label: 'About Us', url: '#about' },
      { label: 'Features', url: '#features' },
      { label: 'Pricing', url: '#pricing' },
      { label: 'FAQ', url: '#faq' },
      { label: 'Blog', url: '#blog' },
      { label: 'Careers', url: '#careers' }
    ]
  }
};

/**
 * Get the landing page configuration
 * 
 * This function tries to load the configuration from the LANDING_PAGE_CONFIG
 * environment variable. If it's not available or invalid, it falls back to the
 * default configuration.
 */
export function getLandingPageConfig(): LandingPageConfig {
  try {
    const envConfig = process.env.LANDING_PAGE_CONFIG;
    if (envConfig) {
      const parsedConfig = JSON.parse(envConfig);
      return {
        ...defaultConfig,
        ...parsedConfig
      };
    }
  } catch (error) {
    console.error('Failed to parse LANDING_PAGE_CONFIG:', error);
  }
  
  return defaultConfig;
}