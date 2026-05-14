import Anthropic from '@anthropic-ai/sdk';
import type { InteractiveContent } from '../types';

const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;

function getClient(): Anthropic | null {
  if (!apiKey) return null;
  return new Anthropic({ apiKey, dangerouslyAllowBrowser: true });
}

const PROMPTS: Record<'science' | 'craft' | 'recipe', string> = {
  science: `Suggest one easy, safe science experiment for kids ages 4-8. Use only common household materials.
Respond with JSON only, no markdown, in this exact format:
{
  "title": "Experiment name",
  "materialsOrIngredients": ["item1", "item2"],
  "steps": ["Step 1: ...", "Step 2: ..."],
  "estimatedTime": "20 minutes",
  "ageSuitability": "Ages 4-8",
  "sourceUrl": ""
}
Flag any steps that need a parent's help with "(Parent help needed)".`,

  craft: `Suggest one simple craft project for kids ages 4-8 using common household materials.
Respond with JSON only, no markdown, in this exact format:
{
  "title": "Craft name",
  "materialsOrIngredients": ["item1", "item2"],
  "steps": ["Step 1: ...", "Step 2: ..."],
  "estimatedTime": "30 minutes",
  "ageSuitability": "Ages 4-8",
  "sourceUrl": ""
}
Flag any steps that need scissors or glue guns with "(Parent help needed)".`,

  recipe: `Suggest one easy, kid-friendly recipe that kids ages 4-8 can help make.
Respond with JSON only, no markdown, in this exact format:
{
  "title": "Recipe name",
  "materialsOrIngredients": ["ingredient1", "ingredient2"],
  "steps": ["Step 1: ...", "Step 2: ..."],
  "estimatedTime": "20 minutes",
  "ageSuitability": "Ages 4-8",
  "sourceUrl": ""
}
Flag any steps involving heat or sharp tools with "(Parent help needed)".`,
};

export async function generateInteractiveContent(
  type: 'science' | 'craft' | 'recipe'
): Promise<InteractiveContent> {
  const client = getClient();
  if (!client) {
    // Return a placeholder when no API key is set
    return {
      title: 'API Key Not Set',
      materialsOrIngredients: ['Set VITE_ANTHROPIC_API_KEY in your .env file'],
      steps: ['Add your Anthropic API key to enable AI-generated activities'],
      estimatedTime: 'N/A',
      sourceUrl: '',
      ageSuitability: 'Ages 4-8',
    };
  }

  const message = await client.messages.create({
    model: 'claude-sonnet-4-5',
    max_tokens: 1024,
    messages: [{ role: 'user', content: PROMPTS[type] }],
  });

  const text = message.content[0].type === 'text' ? message.content[0].text : '';

  try {
    const parsed = JSON.parse(text);
    return {
      title: parsed.title || 'Activity',
      materialsOrIngredients: parsed.materialsOrIngredients || [],
      steps: parsed.steps || [],
      estimatedTime: parsed.estimatedTime || '30 minutes',
      sourceUrl: parsed.sourceUrl || '',
      ageSuitability: parsed.ageSuitability || 'Ages 4-8',
    };
  } catch {
    return {
      title: 'Activity Idea',
      materialsOrIngredients: [],
      steps: [text],
      estimatedTime: '30 minutes',
      sourceUrl: '',
      ageSuitability: 'Ages 4-8',
    };
  }
}
