export function convertToEmoji(countryCode: string | null): string {
  if (!countryCode) return "";
  const codePoints: number[] = countryCode
    .toUpperCase()
    .split("")
    .map((char) => 127397 + char.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
}
