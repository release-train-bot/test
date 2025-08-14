'use client';

import * as React from 'react';
import { useTranslations } from 'next-intl';
import { 
  Box, 
  Container, 
  Typography, 
  Accordion,
  AccordionSummary,
  AccordionDetails,
  useMediaQuery
} from '@mui/material';
import { styled, useTheme } from '@mui/material/styles';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const SectionContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(10, 0),
  backgroundColor: (theme.vars || theme).palette.mode === 'dark' 
    ? (theme.vars || theme).palette.grey[900] 
    : (theme.vars || theme).palette.grey[100],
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
  marginBottom: theme.spacing(6),
  textAlign: 'center',
  maxWidth: '800px',
  marginLeft: 'auto',
  marginRight: 'auto',
}));

const StyledAccordion = styled(Accordion)(({ theme }) => ({
  marginBottom: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  '&:before': {
    display: 'none',
  },
  boxShadow: theme.shadows[2],
}));

const StyledAccordionSummary = styled(AccordionSummary)(({ theme }) => ({
  padding: theme.spacing(2, 3),
  '& .MuiAccordionSummary-content': {
    margin: 0,
  },
}));

const QuestionText = styled(Typography)(({ theme }) => ({
  fontWeight: 600,
  fontSize: theme.typography.pxToRem(16),
}));

const AnswerText = styled(Typography)(({ theme }) => ({
  color: (theme.vars || theme).palette.text.secondary,
  fontSize: theme.typography.pxToRem(15),
  lineHeight: 1.6,
}));

interface AppFAQProps {
  title?: string;
  subtitle?: string;
  faqs?: Array<{
    id: string;
    question: string;
    answer: string;
  }>;
}

export default function AppFAQ({
  title,
  subtitle,
  faqs: configFaqs
}: AppFAQProps) {
  const t = useTranslations('components.AppFAQ');
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [expanded, setExpanded] = React.useState<string | false>(false);

  const handleChange = (panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
    setExpanded(isExpanded ? panel : false);
  };

  // Use provided values or fallback to translations
  const displayTitle = title || t('title');
  const displaySubtitle = subtitle || t('subtitle');

  // FAQ items would come from configuration or fallback to translations
  const faqItems = configFaqs || [
    {
      id: 'pricing',
      question: t('faqs.pricing.question'),
      answer: t('faqs.pricing.answer')
    },
    {
      id: 'dataPrivacy',
      question: t('faqs.dataPrivacy.question'),
      answer: t('faqs.dataPrivacy.answer')
    },
    {
      id: 'compatibility',
      question: t('faqs.compatibility.question'),
      answer: t('faqs.compatibility.answer')
    },
    {
      id: 'updates',
      question: t('faqs.updates.question'),
      answer: t('faqs.updates.answer')
    },
    {
      id: 'offline',
      question: t('faqs.offline.question'),
      answer: t('faqs.offline.answer')
    },
    {
      id: 'support',
      question: t('faqs.support.question'),
      answer: t('faqs.support.answer')
    }
  ];

  return (
    <SectionContainer id="faq">
      <Container maxWidth="md">
        <SectionTitle variant="h2">
          {displayTitle}
        </SectionTitle>
        <SectionSubtitle variant="body1">
          {displaySubtitle}
        </SectionSubtitle>
        
        <Box>
          {faqItems.map((item) => (
            <StyledAccordion
              key={item.id}
              expanded={expanded === item.id}
              onChange={handleChange(item.id)}
              disableGutters
            >
              <StyledAccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls={`${item.id}-content`}
                id={`${item.id}-header`}
              >
                <QuestionText>
                  {item.question}
                </QuestionText>
              </StyledAccordionSummary>
              <AccordionDetails>
                <AnswerText>
                  {item.answer}
                </AnswerText>
              </AccordionDetails>
            </StyledAccordion>
          ))}
        </Box>
      </Container>
    </SectionContainer>
  );
}