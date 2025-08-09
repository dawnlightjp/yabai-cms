# Yabai CMS

![Yabai CMS Screenshot](docs/images/yabai-cms-screenshot.png)

Yabai CMS is an agent-first, multi-lingual, multi-tenant and high-performance Content Management System (CMS) starter kit. It provides a solid foundation for developers and website administrators to quickly build and deploy multiple modern, content-driven websites.

## Tech Stack

*   **Frontend:** Next.js (App Router) with built-in i18n features
*   **UI Framework:** Tailwind CSS + Preline UI
*   **Backend (Headless CMS):** Sanity.io
*   **Media Storage:** Sanity.io (built-in asset management)

## Features

*   Multi-lingual Support
*   Responsive Design
*   Static Site Generation (SSG) with ISR
*   Advanced SEO (meta/OG tags, canonical URLs, hreflang, sitemap.xml)
*   Dynamic Taxonomy (Categories, Tags)
*   Hot Articles & View Counter
*   Media Management (Sanity.io)
*   Audio Playback
*   API-driven Content Creation
*   Cookie Consent Banner
*   **Configurable Multi-language Support** - Add any languages you need
*   **Lightning Fast** - Static site generation with Next.js 15
*   **Modern UI** - Tailwind CSS with Preline UI components
*   **Responsive Design** - Mobile-first approach
*   **Production Ready** - Enterprise-grade security and testing
*   **SEO Optimized** - Built-in SEO best practices
*   **Developer Experience** - TypeScript, hot reload, comprehensive testing

## Getting Started

### Prerequisites

*   Node.js (v18.x.x - v22.x.x recommended)
*   npm or Yarn
*   Git

### 1. Clone the Repository

```bash
git clone https://github.com/flyakite/yabai-cms.git
cd yabai-cms
```

### 2. CMS Setup (Sanity.io)

1.  **Navigate to the Sanity project directory:**
    ```bash
    cd yabai-cms
    ```

2.  **Install Sanity CLI (if not already installed):**
    ```bash
    npm install -g @sanity/cli
    ```

3.  **Install dependencies:**
    ```bash
    npm install
    ```

4.  **Initialize Sanity Project (if starting fresh):**
    If you haven't already initialized your Sanity project, run:
    ```bash
    sanity init
    ```
    *   When prompted, select "Create new project".
    *   Choose a project name (e.g., "Yabai CMS").
    *   Use the default dataset configuration (`production`).
    *   Select the project template: **"Clean project with no predefined schemas"**.
    *   The CLI will create a new `yabai-cms` directory (if you're in the root, it will create it there, otherwise it will use the current directory).

5.  **Define Content Schemas:**
    The project includes pre-defined schemas in `schemaTypes/` for `article`, `category`, `tag`, `site`, `global`, `seo`, `footerComponent`, `socialLink`, and `legalLink`. These define your content model.

6.  **Run Sanity Studio Development Server:**
    ```bash
    npm run dev
    ```
    This will start the Sanity Studio at `http://localhost:3333` (or another port if 3333 is in use).

7.  **Populate Sample Data (Optional but Recommended):**
    Log in to the Sanity Studio and manually create sample content for testing purposes.

8.  **Generate Sanity API Token:**
    In your Sanity project settings (manage.sanity.io), create a new API token with `read` access. You will need this for the frontend.

### 3. Frontend Setup (Next.js)

1.  **Navigate to the frontend directory:**
    ```bash
    cd frontend
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Create `.env.local` file:**
    Copy the `.env.example` file and rename it to `.env.local` (or create it manually):
    ```bash
    cp .env.example .env.local
    ```

4.  **Configure Environment Variables:**
    Open the newly created `.env.local` file and fill in the required values:
    *   `NEXT_PUBLIC_SANITY_PROJECT_ID`: Your Sanity project ID (found in `yabai-cms/sanity.json` or Sanity manage dashboard).
    *   `NEXT_PUBLIC_SANITY_DATASET`: Your Sanity dataset (e.g., `production`).
    *   `NEXT_PUBLIC_SANITY_API_VERSION`: The Sanity API version (e.g., `2024-07-08`).
    *   `SANITY_API_TOKEN`: The API token you generated in Sanity (ensure it has `read` access).
    *   `NEXT_PUBLIC_SITE_URL`: Your frontend URL (e.g., `http://localhost:3000`)
    *   **Email Configuration for Contact Form (if applicable):**
        *   `EMAIL_HOST`
        *   `EMAIL_PORT`
        *   `EMAIL_SECURE`
        *   `EMAIL_USER`
        *   `EMAIL_PASS`
        *   `EMAIL_TO`

5.  **Run Next.js Development Server:**
    ```bash
    npm run dev
    ```
    This will start the Next.js frontend at `http://localhost:3000`.

## Language Configuration

### Adding/Removing Languages

The CMS supports configurable multi-language content. To customize the available languages:

#### 1. Update Language Configuration

Edit the language lists in these files:

**Frontend Language Switcher:**
```typescript
// src/components/common/LanguageSwitcher.tsx
const locales = [
  { code: 'en', name: 'English' },
  { code: 'zh-TW', name: '繁體中文' },
  { code: 'zh-CN', name: '简体中文' },
  { code: 'ja', name: '日本語' },
  { code: 'th', name: 'ไทย' },
  { code: 'vi', name: 'Tiếng Việt' },
  // Add your languages here
];
```

**Middleware Configuration:**
```typescript
// src/middleware.ts
const locales = ['en', 'zh-TW', 'zh-CN', 'ja', 'th', 'vi']; // Add your locale codes
const defaultLocale = 'en'; // Set your default language
```

**Sanity Schema Configuration:**
```typescript
// yabai-cms/sanity.config.ts
documentInternationalization({
  supportedLanguages: [
    {id: 'en', title: 'English'},
    {id: 'ja', title: 'Japanese'},
    // Add your languages here
  ],
  schemaTypes: ['article', 'global'], // Documents to internationalize
}),
```

#### 2. Update Static Generation

Add your new locales to the static generation configuration:

```typescript
// src/app/[lng]/articles/[slug]/page.tsx (and similar pages)
export async function generateStaticParams() {
  const articles = await getArticles('en'); // Or fetch from Sanity
  const locales = ['en', 'zh-TW', 'zh-CN', 'ja', 'th', 'vi']; // Add your locales

  return articles.flatMap((article: { slug: { current: string } }) =>
    locales.map((lng: string) => ({ slug: article.slug.current, lng }))
  );
}
```

#### 3. Language-Specific Content

The CMS uses file-based routing for languages:
- `/` - Default language (English)
- `/[locale]/` - Other languages (e.g., `/fr/`, `/de/`)

### Default Language

To change the default language, update:

```typescript
// src/middleware.ts
const defaultLocale = 'en'; // Change to your preferred default
```

## Newsletter Subscription Setup

The CMS includes a newsletter subscription feature powered by Brevo (formerly Sendinblue).

### Setting up Brevo

1. **Create a Brevo Account**
   - Visit [Brevo.com](https://www.brevo.com) and sign up for a free account
   - Free tier includes 300 emails/day which is great for getting started

2. **Get Your API Key**
   - Go to your Brevo dashboard
   - Navigate to **Settings** → **API Keys**
   - Create a new API key with **Contacts** permissions
   - Copy the API key

3. **Create a Contact List** (Optional but recommended)
   - Go to **Contacts** → **Lists**
   - Create a new list for your newsletter subscribers
   - Note the List ID number

4. **Configure Environment Variables**
   
   Add these variables to your `.env.local` file:
   
   ```bash
   # Brevo Configuration
   BREVO_API_KEY=your_brevo_api_key_here
   BREVO_LIST_ID=123  # Optional: Your list ID number
   ```

5. **Test the Integration**
   - Start your development server: `npm run dev`
   - Navigate to the footer newsletter form
   - Enter a test email and click "Subscribe"
   - Check your Brevo dashboard to see if the contact was added

### Newsletter Features

- ✅ **Email validation** - Prevents invalid emails
- ✅ **Duplicate handling** - Gracefully handles already subscribed emails  
- ✅ **Loading states** - Shows spinner during submission
- ✅ **Success/error feedback** - Clear user feedback
- ✅ **Multi-language support** - Form text translates with site language
- ✅ **Responsive design** - Works on all device sizes

### Customizing the Newsletter

You can customize the newsletter form by:

1. **Modifying the API endpoint** in `src/app/api/newsletter/subscribe/route.ts`
2. **Adding custom fields** by updating the Brevo contact payload
3. **Styling the form** in `src/components/common/NewsletterForm.tsx`
4. **Adding welcome emails** through Brevo's automation features

### Troubleshooting

- **"Brevo API key not configured"**: Check your `.env.local` file
- **Form not submitting**: Check browser console for errors
- **Emails not appearing in Brevo**: Verify your API key has Contacts permissions

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── [lng]/             # Localized pages
│   ├── globals.css        # Global styles
│   └── layout.tsx         # Root layout
├── components/            # React components
│   ├── common/           # Shared components
│   ├── home/             # Homepage components
│   └── layout/           # Layout components
├── lib/                  # Utilities and API
└── middleware.ts         # Next.js middleware for i18n
public/
├── locales/              # Translation files
│   ├── en/
│   └── [static-assets]
yabai-cms/                # Sanity Studio project
```

## Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript type checking
```

### Adding New Features

1. Create components in `src/components/`
2. Add pages in `src/app/[lng]/`
3. Update translations in Sanity Studio
4. Test with `npm run dev`

## Running Tests

Make sure your Next.js development server is running (`npm run dev` in the `frontend` directory) before running tests.

*   **Run Unit Tests:**
    ```bash
    cd frontend
    npm test
    ```

*   **Run End-to-End Tests (Playwright):**
    ```bash
    cd frontend
    npm run test-e2e
    ```

*   **Run All Tests (Unit + E2E):**
    ```bash
    cd frontend
    npm run test-all
    ```

## Deployment

### 1. Deploy Sanity Studio

To deploy your Sanity Studio to Sanity's cloud:

1.  **Navigate to your Sanity project directory:**
    ```bash
    cd yabai-cms
    ```
2.  **Run the Sanity deploy command:**
    ```bash
    sanity deploy
    ```
    Follow the prompts in your terminal. This will make your Sanity Studio accessible online for content editors.

### 2. Deploy Frontend (Next.js)

To deploy your Next.js frontend (e.g., to Vercel or Netlify):

1.  **Connect your GitHub repository** to your chosen hosting platform (Vercel, Netlify, etc.).
2.  **Configure Build Settings:**
    *   Ensure the **root directory** for the build is set to `frontend/`.
    *   The build command should typically be `npm run build` (Vercel usually detects this automatically for Next.js projects).
3.  **Add Environment Variables:**
    In your hosting platform's project settings, add the following environment variables. These are crucial for your frontend to connect to your Sanity CMS:
    *   `NEXT_PUBLIC_SANITY_PROJECT_ID`
    *   `NEXT_PUBLIC_SANITY_DATASET`
    *   `NEXT_PUBLIC_SANITY_API_VERSION`
    *   `SANITY_API_TOKEN` (This token should have `read` access and is used for fetching content from Sanity. **Keep this token secure and do not expose it publicly.**)
    *   Any other environment variables required by your frontend (e.g., for email configuration if you're using the contact form).
4.  **Trigger Deployment:**
    Push your changes to your connected GitHub repository, or manually trigger a new deployment from your hosting platform's dashboard.

## Contributing

Contributions are welcome! Please see `CONTRIBUTING.md` for more details.

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

- 📚 [Documentation](docs/)
- 🐛 [Issue Tracker](https://github.com/your-repo/issues)
- 💬 [Discussions](https://github.com/your-repo/discussions)

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS.