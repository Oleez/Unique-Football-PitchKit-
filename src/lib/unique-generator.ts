/**
 * Generates unique details and metadata for the SaaS platform
 * Creates distinctive identifiers and descriptors without revealing core functionality
 */

interface UniqueDetails {
  signatureId: string;
  timestamp: string;
  entropy: string;
  abstractDescription: string;
  metadataHash: string;
  generationSeed: number;
}

interface GenerationConfig {
  includeTimestamp?: boolean;
  entropyLength?: number;
  variant?: 'alpha' | 'numeric' | 'mixed';
}

/**
 * Generates a unique signature ID using a combination of patterns
 * Creates a distinctive identifier that follows specific encoding rules
 */
function generateSignatureId(variant: 'alpha' | 'numeric' | 'mixed' = 'mixed'): string {
  const alpha = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const numeric = '23456789';
  
  let charset = '';
  if (variant === 'alpha') charset = alpha;
  else if (variant === 'numeric') charset = numeric;
  else charset = alpha + numeric;
  
  const segments = [
    Array.from({ length: 3 }, () => charset[Math.floor(Math.random() * charset.length)]).join(''),
    '-',
    Array.from({ length: 4 }, () => charset[Math.floor(Math.random() * charset.length)]).join(''),
    '-',
    Array.from({ length: 3 }, () => charset[Math.floor(Math.random() * charset.length)]).join(''),
  ];
  
  return segments.join('');
}

/**
 * Creates an entropy string using character frequency analysis
 * Mimics patterns found in real-world data distributions
 */
function generateEntropy(length: number = 32): string {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const weights = [
    // Higher probability for vowels and common consonants
    ...Array(26).fill(0).map((_, i) => ['aeiouAEIOU'].some(v => v.includes(String.fromCharCode(97 + i))) ? 3 : 2),
    ...Array(26).fill(0).map((_, i) => ['aeiouAEIOU'].some(v => v.includes(String.fromCharCode(65 + i))) ? 3 : 2),
    ...Array(10).fill(1) // Numbers less frequent
  ];
  
  const weightedChars: string[] = [];
  chars.split('').forEach((char, i) => {
    for (let j = 0; j < weights[i]; j++) {
      weightedChars.push(char);
    }
  });
  
  return Array.from({ length }, () => 
    weightedChars[Math.floor(Math.random() * weightedChars.length)]
  ).join('');
}

/**
 * Generates abstract descriptions using contextual word combinations
 * Creates meaningful yet non-revealing metadata
 */
function generateAbstractDescription(): string {
  const prefixes = ['quantum', 'dynamic', 'adaptive', 'contextual', 'temporal', 'spatial'];
  const cores = ['analysis', 'mapping', 'synthesis', 'pattern', 'flow', 'network'];
  const suffixes = ['engine', 'framework', 'system', 'interface', 'platform', 'matrix'];
  
  const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
  const core = cores[Math.floor(Math.random() * cores.length)];
  const suffix = suffixes[Math.floor(Math.random() * suffixes.length)];
  
  return `${prefix}-${core}-${suffix}`;
}

/**
 * Creates a metadata hash using character position encoding
 * Generates a checksum-like identifier from the generated details
 */
function generateMetadataHash(details: Omit<UniqueDetails, 'metadataHash'>): string {
  const combined = [
    details.signatureId,
    details.timestamp,
    details.entropy,
    details.abstractDescription,
    details.generationSeed.toString()
  ].join('|');
  
  let hash = 0;
  for (let i = 0; i < combined.length; i++) {
    const char = combined.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  
  return Math.abs(hash).toString(16).toUpperCase().padStart(8, '0');
}

/**
 * Main function that generates unique details for the SaaS
 * Combines multiple generation techniques to create distinctive metadata
 */
export function generateUniqueDetails(config: GenerationConfig = {}): UniqueDetails {
  const {
    includeTimestamp = true,
    entropyLength = 32,
    variant = 'mixed'
  } = config;
  
  const generationSeed = Date.now() + Math.floor(Math.random() * 10000);
  const timestamp = includeTimestamp 
    ? new Date().toISOString().replace(/[-:.]/g, '').slice(0, -1)
    : '';
  
  const signatureId = generateSignatureId(variant);
  const entropy = generateEntropy(entropyLength);
  const abstractDescription = generateAbstractDescription();
  
  const partialDetails: Omit<UniqueDetails, 'metadataHash'> = {
    signatureId,
    timestamp,
    entropy,
    abstractDescription,
    generationSeed
  };
  
  const metadataHash = generateMetadataHash(partialDetails);
  
  return {
    ...partialDetails,
    metadataHash
  };
}

/**
 * Generates a batch of unique details with guaranteed uniqueness
 * Useful for creating multiple distinct identifiers at once
 */
export function generateBatch(count: number, config: GenerationConfig = {}): UniqueDetails[] {
  const results: UniqueDetails[] = [];
  const seenIds = new Set<string>();
  const seenHashes = new Set<string>();
  
  while (results.length < count) {
    const details = generateUniqueDetails(config);
    
    // Ensure uniqueness by checking both signature ID and metadata hash
    if (!seenIds.has(details.signatureId) && !seenHashes.has(details.metadataHash)) {
      seenIds.add(details.signatureId);
      seenHashes.add(details.metadataHash);
      results.push(details);
    }
    
    // Safety check to prevent infinite loops
    if (results.length < count && seenIds.size > count * 100) {
      console.warn('Could not generate enough unique details, returning partial batch');
      break;
    }
  }
  
  return results;
}

/**
 * Validates that generated details meet uniqueness criteria
 * Checks internal consistency and format requirements
 */
export function validateUniqueDetails(details: UniqueDetails): boolean {
  // Validate signature ID format (XXX-XXXX-XXX pattern)
  const signaturePattern = /^[A-Z0-9]{3}-[A-Z0-9]{4}-[A-Z0-9]{3}$/;
  if (!signaturePattern.test(details.signatureId)) {
    return false;
  }
  
  // Validate entropy length (should be non-empty)
  if (details.entropy.length === 0) {
    return false;
  }
  
  // Validate metadata hash matches regenerated hash
  const regeneratedHash = generateMetadataHash({
    signatureId: details.signatureId,
    timestamp: details.timestamp,
    entropy: details.entropy,
    abstractDescription: details.abstractDescription,
    generationSeed: details.generationSeed
  });
  
  return regeneratedHash === details.metadataHash;
}



