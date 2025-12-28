export function getInitials(name: string, wordCount?: number): string {
  const words = name.split(' ');
  const wordsToUse = wordCount ? words.slice(0, Math.min(wordCount, words.length)) : words;
  
  return wordsToUse
    .map(word => word.charAt(0).toUpperCase())
    .join('');
}