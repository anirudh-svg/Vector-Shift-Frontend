// variableParser.js
// Utility for parsing and validating variables in text

/**
 * Parses text to extract valid JavaScript variable names from {{variableName}} patterns
 * 
 * @param {string} text - The text to parse for variables
 * @returns {string[]} - Array of unique valid variable names
 * 
 * Rules:
 * - Variables must be in the format {{variableName}}
 * - Variable names must follow JavaScript identifier rules:
 *   * Start with letter, underscore, or dollar sign
 *   * Contain only letters, numbers, underscores, or dollar signs
 * - Duplicate variable names are deduplicated
 * - Invalid variable names are ignored
 */
export const parseVariables = (text) => {
  if (!text || typeof text !== 'string') {
    return [];
  }

  // Regex to match {{variableName}} patterns
  // Captures the content between {{ and }}
  const variablePattern = /\{\{(\w+)\}\}/g;
  
  // JavaScript identifier validation regex
  // Must start with letter, underscore, or dollar sign
  // Can contain letters, numbers, underscores, or dollar signs
  const identifierPattern = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/;
  
  const variables = new Set(); // Use Set to automatically handle duplicates
  let match;
  
  // Extract all matches
  while ((match = variablePattern.exec(text)) !== null) {
    const variableName = match[1]; // Get the captured group (variable name)
    
    // Validate that it's a valid JavaScript identifier
    if (identifierPattern.test(variableName)) {
      variables.add(variableName);
    }
  }
  
  // Convert Set to Array and return
  return Array.from(variables);
};

/**
 * Calculates the vertical position for a handle based on its index
 * Distributes handles evenly with equal spacing
 * 
 * @param {number} index - The index of the handle (0-based)
 * @param {number} total - Total number of handles
 * @returns {number} - Position as percentage (0-100)
 * 
 * Formula: (index + 1) / (total + 1) * 100
 * Example: For 2 handles, positions are 33.33% and 66.67%
 */
export const calculateHandlePosition = (index, total) => {
  return ((index + 1) / (total + 1)) * 100;
};
