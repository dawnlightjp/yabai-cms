# Full Setup Guide: From Zero to Deployed Website

This guide provides a comprehensive, step-by-step walkthrough for setting up and deploying a new website using the `yabai-cms` boilerplate. We will cover creating and connecting Sanity.io for content management and Vercel for hosting and deployment.

---

### **Prerequisites**

Before you begin, you must have accounts for the following services:

-   **GitHub:** To host your code and connect to Vercel.
-   **Vercel:** For deploying and hosting the frontend.
-   **Sanity.io:** For the content backend (CMS).
-   **A Domain Registrar:** Where you have purchased a custom domain (e.g., Namecheap, GoDaddy, Google Domains).
-   **Node.js & npm:** Installed on your local machine for local development.

---

## Step 1: Set Up the Sanity.io Project

This is your content backend. All your articles, images, and other content will live here.

1.  **Create a New Project:**
    *   Go to [sanity.io/manage](https://sanity.io/manage).
    *   Click "Add new project" and give it a name. Choose the "Start with a blank slate" option.
    *   Once created, you will be taken to the project dashboard. Keep this tab open.

2.  **Get Your Project Credentials:**
    *   In your new Sanity project dashboard, find and note down the **Project ID**.
    *   Navigate to the **Datasets** tab. You will have one dataset, likely named `production`. Note this name down.

3.  **Create an API Write Token:**
    *   Navigate to the **API** tab.
    *   Scroll down to the "Tokens" section and click "Add new token".
    *   Give it a descriptive name (e.g., `vercel-frontend-writer`).
    *   Select **Editor** permissions. This will allow the token to create and publish content.
    *   Save the token. **Copy the token string immediately and save it somewhere secure.** You will not be able to see it again.

4.  **Configure CORS Origins:**
    *   Still in the **API** tab, find the "CORS Origins" section.
    *   Click "Add new origin" and add the following URLs, one by one. This allows your frontend and Studio to communicate with the Sanity API from different domains.
        *   `http://localhost:3000` (for local development)
        *   The URL of your eventual deployed Sanity Studio (e.g., `https://your-name.sanity.studio`)
        *   Your Vercel deployment URL, using a wildcard: `https://*.vercel.app`
        *   Your final custom domain: `https://www.your-domain.com`

## Step 2: Configure the Local Project

Now, you'll connect your local code to the Sanity project you just created.

1.  **Set Environment Variables:**
    *   In the `frontend/` directory of this project, rename the file `.env.example` to `.env.local`.
    *   Open the new `.env.local` file and fill it with the credentials you gathered in Step 1.

    ```
    NEXT_PUBLIC_SANITY_PROJECT_ID="YOUR_PROJECT_ID"
    NEXT_PUBLIC_SANITY_DATASET="production"
    SANITY_API_WRITE_TOKEN="YOUR_API_WRITE_TOKEN"
    ```

2.  **Install Dependencies:**
    *   Open your terminal.
    *   Navigate to the root of the `yabai-cms` project and run `npm install`.
    *   Navigate into the `frontend/` directory (`cd frontend`) and run `npm install` again.

## Step 3: Deploy Frontend to Vercel

1.  **Push to GitHub:** Ensure your entire project folder is a GitHub repository and has been pushed to GitHub.

2.  **Create Vercel Project:**
    *   Log in to your Vercel account.
    *   Click "Add New..." -> "Project".
    *   Select your GitHub repository.
    *   Vercel will automatically detect it as a Next.js project. It will show the `frontend` directory as the root. This is correct.

3.  **Configure Environment Variables in Vercel:**
    *   Before deploying, expand the "Environment Variables" section in the Vercel project setup.
    *   Add the **exact same** three variables from your `.env.local` file:
        *   `NEXT_PUBLIC_SANITY_PROJECT_ID`
        *   `NEXT_PUBLIC_SANITY_DATASET`
        *   `SANITY_API_WRITE_TOKEN`
    *   This is a critical step. Your deployed site will not work without these.

4.  **Deploy:** Click the "Deploy" button. Vercel will build and deploy your frontend. This may take a few minutes.

## Step 4: Connect Your Custom Domain

1.  **Add Domain in Vercel:**
    *   In your new Vercel project dashboard, go to the **Settings** -> **Domains** tab.
    *   Enter your custom domain (e.g., `www.your-domain.com`) and click "Add".

2.  **Configure DNS:**
    *   Vercel will provide you with DNS records (usually an `A` record and/or a `CNAME` record).
    *   Go to your domain registrar's website (where you bought the domain).
    *   Navigate to the DNS management panel for your domain.
    *   Add the DNS records exactly as Vercel specified.

3.  **Wait for Propagation:** DNS changes can take anywhere from a few minutes to several hours to take effect globally. Vercel will automatically provision an SSL certificate once the domain is pointing correctly.

## Step 5: Deploy the Sanity Studio

Your authors need a place to edit content. You will now deploy the Sanity Studio itself.

1.  **Open Your Terminal:** Navigate to the `yabai-cms/` directory (the one that contains `sanity.config.ts`).

2.  **Run the Deploy Command:** Execute the following command:
    ```
    sanity deploy
    ```
3.  **Choose a Hostname:** The command will ask you to choose a hostname for your studio. This will be its public URL. A good choice is something like `your-company.sanity.studio`.

4.  The CLI will then build and deploy your studio. Once complete, you and other authors can visit this URL to manage content.

## Step 6: Create Your First Article

Congratulations! Your entire infrastructure is now set up.

1.  **Log in to the Studio:** Go to your deployed Sanity Studio URL (e.g., `https://your-company.sanity.studio`).
2.  **Create Content:** Log in with your Sanity account. You will see the content types you defined (Article, Category, etc.). Click on "Article" and create your first post using the web interface.
3.  **Verify on Frontend:** After you create and publish the article in the Studio, visit your custom domain. The new article should appear automatically.

Alternatively, you can now use the programmatic approach outlined in `CREATE_ARTICLE.md` to post content via the Gemini CLI.
