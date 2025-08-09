import 'server-only';
import { promises as fs } from 'fs';
import path from 'path';

type Locale = 'en' | 'zh-TW' | 'zh-CN' | 'ja' | 'th' | 'vi';

const dictionaries: Record<Locale, () => Promise<Record<string, any>>> = { // eslint-disable-line @typescript-eslint/no-explicit-any
  en: async () => JSON.parse(await fs.readFile(path.join(process.cwd(), 'public/locales/en/common.json'), 'utf8')),
  'zh-TW': async () => JSON.parse(await fs.readFile(path.join(process.cwd(), 'public/locales/zh-TW/common.json'), 'utf8')),
  'zh-CN': async () => JSON.parse(await fs.readFile(path.join(process.cwd(), 'public/locales/zh-CN/common.json'), 'utf8')),
  'ja': async () => JSON.parse(await fs.readFile(path.join(process.cwd(), 'public/locales/ja/common.json'), 'utf8')),
  'th': async () => JSON.parse(await fs.readFile(path.join(process.cwd(), 'public/locales/th/common.json'), 'utf8')),
  'vi': async () => JSON.parse(await fs.readFile(path.join(process.cwd(), 'public/locales/vi/common.json'), 'utf8')),
};

export const getDictionary = async (locale: string) => dictionaries[locale as Locale]();