# Medi-Nexus Vercel Deployment Guide

This guide covers how to deploy the Monorepo (Client + Server) to Vercel.

## Prerequisites
- A [Vercel Account](https://vercel.com).
- A [GitHub Account](https://github.com).
- Your MongoDB Connection String.

---

## Step 1: Push to GitHub
1.  Initialize git if you haven't (I already did this for you).
2.  Create a **New Repository** on GitHub (e.g., `medi-nexus`).
3.  Push your code:
    ```bash
    git add .
    git commit -m "Ready for deployment"
    git remote add origin https://github.com/YOUR_USERNAME/medi-nexus.git
    git push -u origin main
    ```

---

## Step 2: Deploy the Backend (Server)
1.  Go to your **Vercel Dashboard** > **Add New** > **Project**.
2.  Import your `medi-nexus` repository.
3.  **Configure Project**:
    *   **Project Name**: `medi-nexus-server`
    *   **Framework Preset**: `Other`
    *   **Root Directory**: Click "Edit" and select `server`.
4.  **Environment Variables** (Expand section):
    *   `MONGO_URI`: `your_mongodb_connection_string` (Allow Access from Anywhere likely required in Atlas)
    *   `JWT_SECRET`: `some_complex_secret`
    *   `NODE_ENV`: `production`
    *   `CLIENT_URL`: `*` (Set to `*` initially to avoid CORS errors during setup. Change to your client URL later).
    *   `GOOGLE_CLIENT_ID`: `your_google_id`
    *   `GOOGLE_CLIENT_SECRET`: `your_google_secret`
    *   `GOOGLE_CALLBACK_URL`: `https://medi-nexus-server.vercel.app/api/auth/google/callback` (Update this after you get the domain!)
5.  Click **Deploy**.

**Result**: You will get a URL like `https://medi-nexus-server.vercel.app`.

---

## Step 3: Deploy the Frontend (Client)
1.  Go to Dashboard > **Add New** > **Project**.
2.  Import the **SAME** repository (`medi-nexus`).
3.  **Configure Project**:
    *   **Project Name**: `medi-nexus-client`
    *   **Framework Preset**: `Vite`
    *   **Root Directory**: Click "Edit" and select `client`.
4.  **Environment Variables**:
    *   `VITE_API_URL`: **Paste the Backend URL from Step 2** (e.g., `https://medi-nexus-server.vercel.app`)
       *   *Important:* Do NOT add a trailing slash `/`.
5.  Click **Deploy**.

**Result**: You will get a URL like `https://medi-nexus-client.vercel.app`.

---

## Step 4: Final Configuration
1.  Go back to your **Server** project on Vercel.
2.  Update `CLIENT_URL` to your **Client URL** (e.g., `https://medi-nexus-client.vercel.app`).
3.  Go to **Deployments** tab and **Redeploy** the latest commit for changes to take effect.
4.  Go to **Google Cloud Console** and add your new Client URL to "Authorized JavaScript Origins" and the new Callback URL (`https://medi-nexus-server.vercel.app/api/auth/google/callback`) to "Authorized Redirect URIs".

**Enjoy your live app! 🚀**
