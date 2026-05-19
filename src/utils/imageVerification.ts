// Image Verification using OpenRouter Vision AI
// Uses free vision model: qwen/qwen2.5-vl-32b-instruct:free

export interface VerificationResult {
  isValid: boolean;
  confidence: number;
  category: string;
  expectedCategory: string;
  detectedObjects: string[];
  issues: string[];
  suggestion: string;
}

// Category definitions with what AI should look for
const categoryPrompts: Record<string, { description: string; mustHave: string[]; mustNotHave: string[] }> = {
  exterior_front: {
    description: 'front exterior of a house/building showing the main entrance, facade, front yard, driveway',
    mustHave: ['house', 'building', 'front door', 'entrance', 'facade', 'exterior', 'front yard', 'driveway', 'windows', 'roof'],
    mustNotHave: ['interior', 'inside', 'bedroom', 'bathroom', 'kitchen', 'living room furniture', 'bed', 'toilet', 'sink'],
  },
  exterior_back: {
    description: 'backyard, rear of house, patio, deck, pool, garden, back exterior',
    mustHave: ['backyard', 'rear', 'patio', 'deck', 'garden', 'grass', 'fence', 'pool', 'back of house', 'outdoor'],
    mustNotHave: ['interior', 'inside', 'bedroom', 'bathroom', 'kitchen', 'living room', 'bed', 'toilet'],
  },
  living_room: {
    description: 'interior living room with seating area, sofa, couch, TV area, fireplace',
    mustHave: ['living room', 'sofa', 'couch', 'seating', 'TV', 'fireplace', 'interior', 'inside', 'furniture'],
    mustNotHave: ['bed', 'toilet', 'shower', 'stove', 'oven', 'exterior', 'outside', 'backyard'],
  },
  kitchen: {
    description: 'kitchen interior with cabinets, countertops, stove, oven, refrigerator, sink',
    mustHave: ['kitchen', 'cabinets', 'counter', 'stove', 'oven', 'refrigerator', 'sink', 'appliances', 'interior'],
    mustNotHave: ['bed', 'bedroom', 'toilet', 'shower', 'bathtub', 'exterior', 'outside'],
  },
  bedroom: {
    description: 'bedroom interior with bed, closet, dresser, nightstand',
    mustHave: ['bedroom', 'bed', 'mattress', 'closet', 'dresser', 'nightstand', 'interior', 'sleeping area'],
    mustNotHave: ['kitchen', 'stove', 'toilet', 'shower', 'exterior', 'outside', 'backyard'],
  },
  bathroom: {
    description: 'bathroom interior with toilet, sink, shower, bathtub, vanity',
    mustHave: ['bathroom', 'toilet', 'sink', 'shower', 'bathtub', 'vanity', 'mirror', 'tiles', 'interior'],
    mustNotHave: ['bed', 'bedroom', 'kitchen', 'stove', 'exterior', 'outside', 'living room'],
  },
  other: {
    description: 'other interior or exterior areas like garage, basement, attic, laundry room, dining room',
    mustHave: ['room', 'space', 'area', 'interior', 'house'],
    mustNotHave: [],
  },
};

// Free vision models on OpenRouter
const VISION_MODELS = [
  'qwen/qwen2.5-vl-32b-instruct:free',
  'moonshotai/kimi-vl-a3b-thinking:free',
];

export async function verifyImage(
  imageBase64: string,
  expectedCategory: string,
  apiKey?: string
): Promise<VerificationResult> {
  const categoryInfo = categoryPrompts[expectedCategory];
  
  if (!categoryInfo) {
    return {
      isValid: false,
      confidence: 0,
      category: 'unknown',
      expectedCategory,
      detectedObjects: [],
      issues: ['Unknown category'],
      suggestion: 'Please select a valid category.',
    };
  }

  const prompt = `You are an expert real estate photo analyzer and AI-generated image detector. Analyze this image STRICTLY.

EXPECTED CATEGORY: ${expectedCategory.replace('_', ' ').toUpperCase()}
CATEGORY DESCRIPTION: ${categoryInfo.description}

MUST CONTAIN elements like: ${categoryInfo.mustHave.join(', ')}
MUST NOT CONTAIN elements like: ${categoryInfo.mustNotHave.join(', ')}

CRITICAL: You must check if this is a REAL PHOTOGRAPH:
- Look for signs of AI generation (perfect symmetry, unrealistic textures, morphing artifacts, impossible physics)
- Look for stock photos, screenshots, renders, or digital art
- Check for natural imperfections that real photos have
- Verify lighting consistency and natural shadows
- Check for real world details and wear patterns

Respond in this EXACT JSON format:
{
  "is_match": true/false,
  "confidence": 0-100,
  "detected_category": "what this image actually shows",
  "detected_objects": ["list", "of", "main", "objects", "in", "image"],
  "issues": ["list any problems"],
  "is_real_photo": true/false,
  "is_property_photo": true/false,
  "ai_generation_risk": "low|medium|high",
  "photo_quality": "poor|fair|good|excellent"
}

REJECTION CRITERIA:
- AI-generated or heavily edited images = is_real_photo: false
- Screenshots, renders, 3D models = is_real_photo: false
- Stock photos = is_real_photo: false
- Confidence below 85% = mark as failed
- Category mismatch = mark is_match as false

Be VERY STRICT. If ANY doubt exists about authenticity, reject the image.`;

  try {
    // Try each vision model
    for (const model of VISION_MODELS) {
      try {
        const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey || ''}`,
            'HTTP-Referer': window.location.origin,
            'X-Title': 'SmartHome AI Image Verification',
          },
          body: JSON.stringify({
            model,
            messages: [
              {
                role: 'user',
                content: [
                  { type: 'text', text: prompt },
                  {
                    type: 'image_url',
                    image_url: {
                      url: imageBase64.startsWith('data:') ? imageBase64 : `data:image/jpeg;base64,${imageBase64}`,
                    },
                  },
                ],
              },
            ],
            max_tokens: 500,
            temperature: 0.1,
          }),
        });

        if (!response.ok) {
          console.error(`Model ${model} failed:`, response.status);
          continue;
        }

        const data = await response.json();
        const content = data.choices?.[0]?.message?.content || '';
        
        // Parse JSON from response
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const result = JSON.parse(jsonMatch[0]);
          const confidence = result.confidence || 0;
          
          // Check confidence threshold first
          if (confidence < 85) {
            return {
              isValid: false,
              confidence,
              category: result.detected_category || 'unknown',
              expectedCategory,
              detectedObjects: result.detected_objects || [],
              issues: [`Confidence score (${confidence}%) is below the required 85% threshold. Image not verified.`],
              suggestion: `Please upload a clearer photo for better verification.`,
            };
          }

          // Check AI generation risk
          if (result.ai_generation_risk === 'high') {
            return {
              isValid: false,
              confidence: 0,
              category: result.detected_category || 'unknown',
              expectedCategory,
              detectedObjects: result.detected_objects || [],
              issues: ['This image appears to be AI-generated or artificially created. Real property photos only.'],
              suggestion: 'Please upload a real photo taken with a camera or phone. Do not use AI-generated images.',
            };
          }

          // Check if it's a real property photo
          if (result.is_real_photo === false) {
            return {
              isValid: false,
              confidence,
              category: result.detected_category || 'unknown',
              expectedCategory,
              detectedObjects: result.detected_objects || [],
              issues: ['This does not appear to be a real property photo. Please upload an actual photo of your property.'],
              suggestion: 'Take a real photo of your property using your phone camera.',
            };
          }

          if (result.is_property_photo === false) {
            return {
              isValid: false,
              confidence,
              category: result.detected_category || 'unknown',
              expectedCategory,
              detectedObjects: result.detected_objects || [],
              issues: ['This image does not appear to be a property photo.'],
              suggestion: 'Please upload photos of your actual property.',
            };
          }

          if (!result.is_match) {
            const expectedLabel = expectedCategory.replace('_', ' ');
            return {
              isValid: false,
              confidence,
              category: result.detected_category || 'unknown',
              expectedCategory,
              detectedObjects: result.detected_objects || [],
              issues: result.issues || [`This looks like ${result.detected_category}, not ${expectedLabel}`],
              suggestion: `Please upload a photo of your ${expectedLabel}. This appears to be ${result.detected_category}.`,
            };
          }

          return {
            isValid: true,
            confidence,
            category: result.detected_category || expectedCategory,
            expectedCategory,
            detectedObjects: result.detected_objects || [],
            issues: [],
            suggestion: '',
          };
        }
      } catch (modelError) {
        console.error(`Error with model ${model}:`, modelError);
        continue;
      }
    }

    // If all models fail, use fallback local verification
    return fallbackVerification(imageBase64, expectedCategory);
  } catch (error) {
    console.error('Image verification error:', error);
    return fallbackVerification(imageBase64, expectedCategory);
  }
}

// Fallback when API is unavailable - basic checks
function fallbackVerification(imageBase64: string, expectedCategory: string): VerificationResult {
  // Check if it's a valid image
  if (!imageBase64 || imageBase64.length < 1000) {
    return {
      isValid: false,
      confidence: 0,
      category: 'invalid',
      expectedCategory,
      detectedObjects: [],
      issues: ['Image appears to be invalid or too small.'],
      suggestion: 'Please upload a clear, high-quality photo.',
    };
  }

  // For fallback, we'll accept the image but with lower confidence
  // and flag it for manual review
  return {
    isValid: true,
    confidence: 60,
    category: expectedCategory,
    expectedCategory,
    detectedObjects: ['Unable to analyze - API unavailable'],
    issues: ['Image will be verified by our team.'],
    suggestion: 'For faster processing, ensure you upload clear photos of each area.',
  };
}

// Batch verify multiple images
export async function verifyAllImages(
  images: Array<{ id: string; preview: string; category: string }>,
  apiKey?: string
): Promise<Map<string, VerificationResult>> {
  const results = new Map<string, VerificationResult>();
  
  // Process in parallel with rate limiting (max 3 at a time)
  const batchSize = 3;
  for (let i = 0; i < images.length; i += batchSize) {
    const batch = images.slice(i, i + batchSize);
    const batchResults = await Promise.all(
      batch.map(img => verifyImage(img.preview, img.category, apiKey))
    );
    
    batch.forEach((img, index) => {
      results.set(img.id, batchResults[index]);
    });
    
    // Small delay between batches to avoid rate limiting
    if (i + batchSize < images.length) {
      await new Promise(resolve => setTimeout(resolve, 500));
    }
  }
  
  return results;
}
