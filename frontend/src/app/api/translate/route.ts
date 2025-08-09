import { NextResponse } from 'next/server';
import { createClient } from '@sanity/client';

const SANITY_API_TOKEN = process.env.SANITY_API_TOKEN;

export async function POST(request: Request) {
  if (!SANITY_API_TOKEN) {
    return NextResponse.json({ message: 'Sanity API token not configured' }, { status: 500 });
  }

  const client = createClient({
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
    apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION,
    useCdn: false,
    token: SANITY_API_TOKEN,
  });

  try {
    const body = await request.json();
    const { _id, _type, title, content } = body;

    if (!_id || !_type || !title || !content) {
      return NextResponse.json({ message: 'Missing required fields in webhook payload' }, { status: 400 });
    }

    // Define target languages (excluding English as it's the source)
    const targetLanguages = ['ja', 'th', 'vi', 'zh-CN', 'zh-TW'];

    for (const lang of targetLanguages) {
      // Simulate translation (replace with actual translation service API call)
      const translatedTitle = `${title} (${lang})`; 
      const translatedContent = content.map((block: any) => {
        if (block._type === 'block' && block.children) {
          return {
            ...block,
            children: block.children.map((child: any) => ({
              ...child,
              text: `${child.text} (${lang})`,
            })),
          };
        }
        return block;
      });

      const newDoc = {
        _id: `${_id}-i18n-${lang}`,
        _type: _type,
        title: translatedTitle,
        content: translatedContent,
        __i18n_lang: lang,
        __i18n_base: _id,
      };

      await client.createOrReplace(newDoc);
    }

    return NextResponse.json({ message: 'Translation process initiated' }, { status: 200 });
  } catch (error) {
    console.error('Webhook processing error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
