/**
 * Highlights AI-related keywords in text
 * @param {string} text - The text to process
 * @returns {JSX.Element} - Text with highlighted keywords
 */
export const highlightAIKeywords = (text) => {
  if (!text) return text;

  // List of AI-related keywords to highlight (case-insensitive)
  const keywords = [
    'Artificial Intelligence',
    'Machine Learning',
    'Deep Learning',
    'Neural Network',
    'Natural Language Processing',
    'Computer Vision',
    'Large Language Model',
    'AI-Powered',
    'AI Powered',
    'AI-driven',
    'AI driven',
    'Generative AI',
    'ChatGPT',
    'A.I.',
    'NLP',
    'GPT',
    'LLM',
    'ML',
    'AI',
  ];

  // Create a regex pattern that matches any of the keywords as whole words
  // Sort by length (longest first) to match longer phrases first
  const sortedKeywords = keywords.sort((a, b) => b.length - a.length);
  
  // Use word boundaries (\b) for single words, but not for phrases with spaces or hyphens
  const pattern = sortedKeywords.map(keyword => {
    const escapedKeyword = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    
    // If keyword contains spaces or hyphens, don't add word boundaries
    if (keyword.includes(' ') || keyword.includes('-')) {
      return escapedKeyword;
    }
    
    // For single words, use word boundaries to match whole words only
    return `\\b${escapedKeyword}\\b`;
  }).join('|');
  
  const regex = new RegExp(`(${pattern})`, 'gi');

  // Split text by the pattern
  const parts = text.split(regex);

  return (
    <>
      {parts.map((part, index) => {
        // Check if this part matches any keyword (case-insensitive)
        const isKeyword = keywords.some(
          keyword => keyword.toLowerCase() === part.toLowerCase()
        );
        
        if (isKeyword) {
          return (
            <span key={index} className="text-purple-500 font-semibold">
              {part}
            </span>
          );
        }
        return <span key={index}>{part}</span>;
      })}
    </>
  );
};

/**
 * Highlights AI keywords in text for use in className-based styling
 * Returns an array of text segments with their highlight status
 */
export const getHighlightedSegments = (text) => {
  if (!text) return [{ text, highlighted: false }];

  const keywords = [
    'Artificial Intelligence',
    'Machine Learning',
    'Deep Learning',
    'Neural Network',
    'Natural Language Processing',
    'Computer Vision',
    'Large Language Model',
    'AI-Powered',
    'AI Powered',
    'AI-driven',
    'AI driven',
    'Generative AI',
    'ChatGPT',
    'A.I.',
    'NLP',
    'GPT',
    'LLM',
    'ML',
    'AI',
  ];

  const sortedKeywords = keywords.sort((a, b) => b.length - a.length);
  
  const pattern = sortedKeywords.map(keyword => {
    const escapedKeyword = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    
    if (keyword.includes(' ') || keyword.includes('-')) {
      return escapedKeyword;
    }
    
    return `\\b${escapedKeyword}\\b`;
  }).join('|');
  
  const regex = new RegExp(`(${pattern})`, 'gi');
  const parts = text.split(regex);

  return parts.map(part => ({
    text: part,
    highlighted: keywords.some(
      keyword => keyword.toLowerCase() === part.toLowerCase()
    )
  }));
};
