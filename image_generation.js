const BYTEPLUES_API_KEY = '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';
const BYTEPLUES_API_ENDPOINT = 'https://ark.ap-southeast.bytepluses.com/api/v3/images/generations';

const imageCache = new Map();

export async function generateImageViaBytePlus(prompt) {
  if (imageCache.has(prompt)) {
    return imageCache.get(prompt);
  }

  try {
    const response = await fetch(`https://dev-edge.flowith.net/api-proxy/${encodeURIComponent(BYTEPLUES_API_ENDPOINT)}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': BYTEPLUES_API_KEY
      },
      body: JSON.stringify({
        prompt: prompt,
        model: 'bce-image-suite',
        size: '1024x1024',
        batch_size: 1
      })
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    
    if (data.data && data.data.length > 0 && data.data[0].url) {
      const imageUrl = data.data[0].url;
      imageCache.set(prompt, imageUrl);
      return imageUrl;
    }

    return getFallbackImage(prompt);
  } catch (error) {
    console.error('Image generation failed:', error);
    return getFallbackImage(prompt);
  }
}

function getFallbackImage(prompt) {
  const keywords = prompt.toLowerCase();
  let color = 'from-green-400 to-emerald-500';
  
  if (keywords.includes('pothos')) color = 'from-green-400 to-lime-400';
  else if (keywords.includes('snake') || keywords.includes('jlad')) color = 'from-green-700 to-gray-800';
  else if (keywords.includes('monstera')) color = 'from-emerald-500 to-green-600';
  else if (keywords.includes('peace')) color = 'from-white to-yellow-50';
  else if (keywords.includes('aloe')) color = 'from-green-300 to-green-600';
  else if (keywords.includes('spider')) color = 'from-lime-300 to-green-500';
  
  const svg = `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:rgba(34,197,94,0.1);stop-opacity:1" />
        <stop offset="100%" style="stop-color:rgba(16,185,129,0.2);stop-opacity:1" />
      </linearGradient>
    </defs>
    <rect width="400" height="400" fill="white"/>
    <rect width="400" height="400" fill="url(#grad)"/>
    <circle cx="200" cy="150" r="80" fill="#22c55e" opacity="0.3"/>
    <path d="M200 80 Q220 120 200 180 Q180 120 200 80" fill="#16a34a"/>
    <path d="M170 140 Q160 160 170 200 Q155 170 170 140" fill="#15803d" opacity="0.7"/>
    <path d="M230 140 Q240 160 230 200 Q245 170 230 140" fill="#15803d" opacity="0.7"/>
  </svg>`;
  
  return `data:image/svg+xml;base64,${btoa(svg)}`;
}
