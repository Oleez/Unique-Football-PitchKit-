/**
 * Example usage of the unique details generator
 * Demonstrates how to generate unique SaaS metadata
 */

import { generateUniqueDetails, generateBatch, validateUniqueDetails } from './unique-generator';

// Example 1: Generate a single unique detail set
const singleDetail = generateUniqueDetails();
console.log('Single Generated Detail:', singleDetail);

// Example 2: Generate with custom configuration
const customDetail = generateUniqueDetails({
  includeTimestamp: true,
  entropyLength: 64,
  variant: 'mixed'
});
console.log('Custom Generated Detail:', customDetail);

// Example 3: Generate a batch of unique details
const batchDetails = generateBatch(5, {
  variant: 'alpha'
});
console.log('Batch Generated Details:', batchDetails);

// Example 4: Validate generated details
const isValid = validateUniqueDetails(singleDetail);
console.log('Is Valid:', isValid);

// Example 5: Use in a function context
export function createUniqueMetadata() {
  const details = generateUniqueDetails();
  
  return {
    id: details.signatureId,
    hash: details.metadataHash,
    description: details.abstractDescription,
    createdAt: details.timestamp,
    entropy: details.entropy.substring(0, 16) + '...' // Truncate for display
  };
}



