# Migration Plan: From Strapi to Sanity CMS

This document outlines the steps to migrate the project from a Strapi-based backend to a new, fresh Sanity.io CMS. This plan is designed to establish a more robust and flexible content backend, specifically tailored to support multitenancy (multisite) and advanced multi-language workflows from the ground up.

**Key Objectives:**

*   Replace the existing `/backend` (Strapi) with a new `/sanity` directory.
*   Start with a fresh content model; no data migration from Strapi is required.
*   Implement a multitenant architecture to support multiple sites from a single Sanity project.
*   Use **GROQ** as the primary query language for the frontend for maximum flexibility and performance.
*   Lay the groundwork for future automated content translation.

---

## Phase 1: Project Scaffolding & Sanity Initialization

**Goal:** Remove the old backend and set up the new Sanity project structure.

1.  **Remove Strapi Backend:**
    *   **Action:** Delete the entire `/backend` directory from the project root.
    *   **Reasoning:** This removes all Strapi-related code, dependencies, and configurations, ensuring a clean slate.

2.  **Clean Up Root `package.json`:**
    *   **Action:** Review the root `package.json` and remove any scripts or dev dependencies that were used to run the Strapi backend concurrently (e.g., `concurrently`, `npm-run-all`).

3.  **Initialize Sanity Project:**
    *   **Action:** Run the following commands in the project root:
        ```bash
        # Install the Sanity CLI globally if not already installed
        npm install -g @sanity/cli

        # Initialize a new Sanity project
        sanity init --coupon gemini
        ```
    *   **Configuration:**
        *   When prompted, select "Create new project".
        *   Choose a project name (e.g., "Yabai CMS").
        *   Use the default dataset configuration (`production`).
        *   Select the project template: **"Clean project with no predefined schemas"**.
        *   The CLI will create a new `/sanity` directory containing the Sanity Studio.

---

## Phase 2: Sanity Schema Definition

**Goal:** Build the content model within the `/sanity` directory to support all required features.

1.  **Create `site` Schema (for Multitenancy):**
    *   **File:** `/sanity/schemas/site.ts`
    *   **Purpose:** Defines a website entity. This is the core of the multitenant setup.
    *   **Fields:** `name` (string), `siteId` (slug), `url` (url), `logo` (image).

2.  **Create Core Content Schemas:**
    *   **`article.ts`:**
        *   **Fields:** `title`, `slug`, `content` (Portable Text), `coverImage`, `excerpt`, `viewCount`, `publishedAt`.
        *   **Multitenancy:** Add a `reference` field pointing to the `site` schema to associate each article with a specific site.
        *   **Relations:** Add `reference` fields to `category` and `tag`.
    *   **`category.ts`:** `name`, `slug`.
    *   **`tag.ts`:** `name`, `slug`.

3.  **Create `global` and Component Schemas:**
    *   **`global.ts`:** A singleton document for site-wide settings.
        *   **Fields:** `siteName`, `defaultSeo` (object), `footer` (object).
        *   **Multitenancy:** Add a `reference` to a `site` to have global settings per site.
    *   **Object Schemas (for reusable components):**
        *   `seo.ts`: `metaTitle`, `metaDescription`, `ogImage`.
        *   `footerComponent.ts`: `description`, `socialLinks` (array of `socialLink`), `legalLinks` (array of `legalLink`).
        *   `socialLink.ts`: `platform` (string), `url` (url).
        *   `legalLink.ts`: `text` (string), `url` (url).

4.  **Configure Internationalization:**
    *   **Action:** Install and configure the `sanity-plugin-internationalization` plugin.
    *   **Configuration:** Set up the plugin to support the project's languages: `en`, `ja`, `th`, `vi`, `zh-CN`, `zh-TW`. This will allow creating language-specific versions of documents like `article` and `global`.

---

## Phase 3: Frontend Integration (Next.js)

**Goal:** Rewire the Next.js frontend to fetch data from Sanity using GROQ.

1.  **Update Dependencies:**
    *   **Action:** In the `/frontend` directory, run:
        ```bash
        # Remove old GraphQL dependencies
        npm uninstall graphql graphql-request

        # Install new Sanity dependencies
        npm install @sanity/client @portabletext/react
        ```

2.  **Configure Sanity Client:**
    *   **Action:** Create a new file `/frontend/src/lib/sanity.ts` to initialize and export the Sanity client.
    *   **Environment Variables:** Update `/frontend/.env.example` and your local `.env` file with the following:
        ```
        NEXT_PUBLIC_SANITY_PROJECT_ID="..."
        NEXT_PUBLIC_SANITY_DATASET="production"
        NEXT_PUBLIC_SANITY_API_VERSION="2024-07-08"
        # Create this token in your Sanity project settings with read access
        SANITY_API_TOKEN="..."
        ```

3.  **Rewrite Data Fetching Logic:**
    *   **File:** `/frontend/src/lib/api.ts`
    *   **Action:** Completely rewrite this file. Replace all `fetchAPI` and GraphQL queries with functions that use the Sanity client and **GROQ queries**.
    *   **Example `getArticles` function:**
        ```typescript
        import { client } from './sanity'; // Assuming client is exported from sanity.ts

        export async function getArticles(locale: string, siteId: string) {
          const query = `*[_type == "article" && site->siteId.current == $siteId && __i18n_lang == $locale] {
            _id,
            title,
            slug,
            coverImage,
            "categories": categories[]->{name, slug}
          }`;
          const params = { locale, siteId };
          return client.fetch(query, params);
        }
        ```

4.  **Update Frontend Components:**
    *   **Action:** Systematically go through all components in `/frontend/src/components` and pages in `/frontend/src/app`.
    *   **Rich Text:** Replace any `dangerouslySetInnerHTML` or Markdown rendering with the `<PortableText />` component from `@portabletext/react` to render `content` fields.
    *   **Data Structures:** Update how components access data from props, as the structure returned by GROQ will differ from the old GraphQL API. For example, an image URL might now be accessed via `image.asset.url`.

---

## Phase 4: Advanced Features & Deployment

**Goal:** Implement the auto-translation workflow and prepare for production.

1.  **Implement Auto-Translation (Post-Migration Task):**
    *   **Trigger:** Create a Sanity webhook that fires whenever a new article is created in the default language (e.g., `en`).
    *   **Endpoint:** Create a new serverless function or Next.js API route (e.g., `/frontend/src/app/api/translate/route.ts`).
    *   **Logic:**
        1.  The endpoint receives the webhook, validating the request.
        2.  It extracts the `_id` and content of the new document.
        3.  It sends the content to a translation service API (e.g., Google Translate, DeepL) for each target language.
        4.  Using the Sanity client (`withToken(SANITY_API_TOKEN)`), it creates new translated document variants in Sanity, linking them to the original.

2.  **Deployment:**
    *   **Sanity Studio:** Deploy the studio to Sanity's cloud so that content editors can access it.
        ```bash
        # Run from the /sanity directory
        sanity deploy
        ```
    *   **Frontend:** Update your Vercel/Netlify deployment with the new Sanity environment variables. Trigger a new deployment to go live with the new CMS.
