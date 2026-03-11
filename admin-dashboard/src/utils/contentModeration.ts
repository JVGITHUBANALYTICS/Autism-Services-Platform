import { PROHIBITED_KEYWORDS } from './constants';
import type { ContentValidationResult } from '../types';

/**
 * Validates content for prohibited clinical/therapeutic keywords
 * Used to ensure platform compliance - no therapy or medical services
 */
export function validateContent(text: string): ContentValidationResult {
  if (!text || text.trim().length === 0) {
    return {
      isValid: true,
      flaggedWords: [],
      suggestions: [],
      severity: 'none',
    };
  }

  const lowerText = text.toLowerCase();
  const flaggedWords: string[] = [];
  const suggestions: string[] = [];

  // Check for prohibited keywords
  PROHIBITED_KEYWORDS.forEach((keyword) => {
    // Use word boundary regex to avoid false positives
    const regex = new RegExp(`\\b${keyword}\\b`, 'i');
    if (regex.test(lowerText)) {
      flaggedWords.push(keyword);
    }
  });

  // Generate suggestions for flagged words
  const replacements: Record<string, string> = {
    'therapy': 'enrichment activities',
    'therapist': 'enrichment provider',
    'treatment': 'activities',
    'intervention': 'support',
    'cure': 'support',
    'aba': 'educational activities',
    'applied behavior analysis': 'skill-building activities',
    'bcba': 'educator',
    'rbt': 'activity facilitator',
    'speech therapy': 'communication practice',
    'language therapy': 'language activities',
    'occupational therapy': 'fine motor activities',
    'physical therapy': 'movement activities',
    'sensory integration therapy': 'sensory play',
    'counseling': 'supportive activities',
    'psychotherapy': 'emotional support activities',
    'diagnosis': 'observation',
    'clinical': 'educational',
    'medical': 'educational',
    'behavior modification': 'positive reinforcement',
    'behavior plan': 'activity plan',
    'iep': 'learning goals',
  };

  flaggedWords.forEach((word) => {
    const suggestion = replacements[word.toLowerCase()];
    if (suggestion) {
      suggestions.push(`Replace "${word}" with "${suggestion}"`);
    }
  });

  // Determine severity
  const criticalKeywords = ['therapy', 'aba', 'treatment', 'diagnosis', 'medical', 'clinical'];
  const hasCritical = flaggedWords.some(word =>
    criticalKeywords.some(critical => word.toLowerCase().includes(critical))
  );

  const severity = flaggedWords.length === 0
    ? 'none'
    : hasCritical
    ? 'violation'
    : 'warning';

  return {
    isValid: flaggedWords.length === 0,
    flaggedWords,
    suggestions,
    severity,
  };
}

/**
 * Sanitizes content by replacing prohibited keywords with acceptable alternatives
 */
export function sanitizeContent(text: string): string {
  if (!text) return text;

  let sanitized = text;

  const replacements: Record<string, string> = {
    'therapy': 'enrichment',
    'therapist': 'provider',
    'treatment': 'activities',
    'intervention': 'support',
    'aba': 'educational activities',
    'speech therapy': 'communication practice',
    'occupational therapy': 'fine motor activities',
    'physical therapy': 'movement activities',
    'sensory integration therapy': 'sensory play',
  };

  Object.entries(replacements).forEach(([prohibited, replacement]) => {
    const regex = new RegExp(`\\b${prohibited}\\b`, 'gi');
    sanitized = sanitized.replace(regex, replacement);
  });

  return sanitized;
}

/**
 * Checks if a provider description is compliant
 */
export function validateProviderDescription(description: string): ContentValidationResult {
  return validateContent(description);
}

/**
 * Checks if a session plan/notes are compliant
 */
export function validateSessionContent(content: string): ContentValidationResult {
  return validateContent(content);
}

/**
 * Gets user-friendly message about validation result
 */
export function getValidationMessage(result: ContentValidationResult): string {
  if (result.isValid) {
    return 'Content is compliant ✓';
  }

  if (result.severity === 'violation') {
    return `⚠️ VIOLATION: This content contains prohibited clinical terminology. ${result.suggestions[0] || 'Please remove therapeutic/medical language.'}`;
  }

  return `⚠️ Warning: This content may contain inappropriate terminology. ${result.suggestions[0] || 'Please review and ensure it describes educational enrichment only.'}`;
}
