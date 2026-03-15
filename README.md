This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on GitHub & Vercel

You don’t need to install Vercel on your machine. Deploy by pushing to GitHub and connecting the repo to Vercel.

### 1. Create a new repo on GitHub

1. Open **https://github.com/new**
2. Set **Repository name** (e.g. `football-assistant`)
3. Choose **Public**, leave “Add a README” **unchecked** (you already have one)
4. Click **Create repository**

### 2. Push this project to your GitHub repo

In your project folder, run (replace `YOUR_USERNAME` and `football-assistant` with your GitHub username and repo name):

```bash
git remote add origin https://github.com/YOUR_USERNAME/football-assistant.git
git branch -M main
git push -u origin main
```

If GitHub asks for a password, use a **Personal Access Token** (Settings → Developer settings → Personal access tokens) instead of your account password.

### 3. Deploy on Vercel

1. Go to **https://vercel.com** and sign in (use “Continue with GitHub”).
2. Click **Add New…** → **Project**.
3. **Import** your `football-assistant` repo (or the repo you created).
4. Leave the default settings and click **Deploy**.

Vercel will build and deploy your app and give you a URL (e.g. `football-assistant.vercel.app`). Every push to `main` will trigger a new deployment.

---

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
