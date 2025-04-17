export async function getScreenshot(siteUrl) {
  const base = 'https://api.microlink.io';
  const encodedUrl = encodeURIComponent(siteUrl);

  const url = `${base}/?url=${encodedUrl}&screenshot=true&meta=false&embed=screenshot.url&overlay.text=${encodeURIComponent(
    '💬 Chat with our AI assistant'
  )}&overlay.y=bottom`;

  return url; // public screenshot URL with overlay
}
