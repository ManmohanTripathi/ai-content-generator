# 🤖 AI Content Generator - Your Personal AI Writing Assistant

An AI-powered content generation platform that helps creators, marketers, and developers produce high-quality content in seconds. Built as a personal project — making content creation as easy as a Google search.

💡 ** [Manmohan Tripathi](https://github.com/manmohanTripathi)** 

---

## ✅ Overview

A full-stack **AI-powered content generation platform** for every creator:
- Browse **18+ AI content templates** across blogs, YouTube, social media, coding, and marketing
- Generate **blog titles, content, and topic ideas** tailored to your niche
- Create **YouTube SEO titles, descriptions, and tags** for maximum reach
- Write, explain, and debug **code** in any programming language
- Produce **Instagram posts, reels, and hashtags** with trending ideas
- Improve writing with **grammar check, text improver, and emoji enhancer**
- Generate **taglines and product descriptions** for e-commerce brands
- Track usage with a **credit system** (10,000 free credits on signup)
- Secured with **Clerk authentication** and persistent **generation history**

---

## 🛠 Tech Stack

| Category | Technologies Used |
|---|---|
| Frontend | Next.js 15, React 19, Tailwind CSS |
| Authentication | Clerk |
| Database ORM | Drizzle ORM |
| AI Integration | Groq |
| Rich Text Editor | Custom Rich Text Editor |
| HTTP Client | Axios |
| Routing | Next.js App Router |
| Database | PostgreSQL / Neon |
| Environment | dotenv |

---

## 📁 Folder Structure

```
AI-Content-Generator/
├── .next/                              # Next.js build output
├── app/                               # Next.js App Router
│   ├── (auth)/                        # Auth route group (Clerk)
│   ├── (context)/                     # React context providers
│   ├── (data)/                        # Data fetching layer
│   ├── api/                           # API route handlers
│   ├── dashboard/                     # Dashboard route
│   │   ├── _components/               # Dashboard-specific components
│   │   │   ├── Header.tsx             # Dashboard header with search
│   │   │   ├── SearchSection.tsx      # Template search & hero banner
│   │   │   ├── SideNav.tsx            # Sidebar navigation
│   │   │   ├── TemplateCard.tsx       # Individual template card
│   │   │   ├── TemplateListSection.tsx# Template grid/list view
│   │   │   └── UsageTrack.tsx         # Credit usage tracking widget
│   │   ├── billing/page.tx            # Billing & credit top-up pages
│   │   ├── content/page.tx            # Content generation pages
│   │   ├── History/page.tx            # Generation history pages
│   │   ├── settings/page.tx           # User settings pages
│   │   ├── layout.tsx                 # Dashboard layout wrapper
│   │   └── page.tsx                   # Dashboard home page
│   ├── favicon.ico                    # App favicon
│   ├── globals.css                    # Global styles
│   ├── layout.tsx                     # Root layout
│   └── page.tsx                       # Landing page
├── components/                        # Shared/global components
├── lib/                               # Utility libraries
├── node_modules/                      # Dependencies
├── public/                            # Static assets
└── utils/                             # Utility helpers
    ├── AIModels.tsx                   # AI model configurations & templates
    ├── db.tsx                         # Database connection
    └── schema.tsx                     # Database schema definitions
```

---

## 🚀 Features

### 🏠 Home — Browse All Templates
A searchable dashboard displaying all 18+ AI tools in a card grid. Filter by category (Blog, YouTube, Coding, Marketing, Instagram, etc.) or search by name to instantly find the right tool.

### ✍️ Blog Tools
- **Blog Title** — Generates catchy blog titles based on your niche and outline
- **Blog Content** — Writes full blog posts from a topic and outline
- **Blog Topic Ideas** — Brainstorms 5 trending blog topics for your niche

### 📺 YouTube Tools
- **YouTube SEO Title** — Produces 5 high-ranked, SEO-optimized video titles
- **YouTube Description** — Writes emoji-rich descriptions under 4–5 lines
- **YouTube Tags** — Generates 10 relevant tags for maximum discoverability

### 📸 Instagram Tools
- **Instagram Post Generator** — Creates 3 ready-to-post captions from keywords
- **Instagram Hashtag Generator** — Outputs 15 trending hashtags for your post
- **Instagram Post/Reel Idea** — Suggests 5–10 trending content ideas for your niche

### 💻 Coding Tools
- **Write Code** — Generates programming code in any language from a description
- **Explain Code** — Breaks down code line by line in plain English
- **Code Bug Detector** — Identifies bugs and provides fix suggestions

### ✏️ Writing Assistant
- **Text Improver** — Rewrites text professionally, fixing grammar and redundancy
- **Add Emojis to Text** — Enhances any text with contextually relevant emojis
- **English Grammar Check** — Corrects grammar errors in your input text

### 📣 Marketing Tools
- **Tagline Generator** — Creates 5–10 catchy taglines for your brand or product
- **Product Description** — Writes SEO-friendly e-commerce product descriptions

### 💳 Billing & Credits
New users start with **10,000 free credits**. The sidebar shows live credit usage (e.g. 1945/100,000). Upgrade to a paid plan from the Billing page to unlock more credits and higher usage limits.

### 📜 History
Every generation is saved to your account. Browse past outputs, re-use prompts, and copy results directly from the History page.

---

## ⚙️ Setup Guide

**1. Clone the repository**
```bash
git clone https://github.com/ManmohanTripathi/ai-content-generator.git
cd AI-Content-Generator
```

**2. Install dependencies**
```bash
npm install --force
```

**3. Configure environment**

Create a `.env.local` file in the root directory:
```
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard
NEXT_PUBLIC_GROQ_API_KEY=your_google_gemini_api_key
NEXT_PUBLIC_DRIZZLE_DB_URL=your_database_connection_string
RAZORPAY_SECRET_KEY=your_razorpay_payment_gateway_secret_key
NEXT_PUBLIC_RAZORPAY_KEY_ID=your_razorpay_payment_gateway_key_id
```

Get your Clerk keys from [Clerk Dashboard](https://clerk.com) ,  your Groq API key from [Groq Dashboard](https://console.groq.com) and your Razorpay test keys from [Razorpay Dashboard](https://razorpay.com).

**4. Push database schema**
```bash
npx drizzle-kit push
```

**5. Start the development server**
```bash
npm run dev
```
App runs at `http://localhost:3000`

---

## 📌 API Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/dashboard` | Browse the available template |
| GET | `/dashboard/history` | Fetch user generation history |
| POST | `/dashboard/settings` | Save user profile & credit data |
| POST | `/dashboard/billing` | Upgrade plan & add credits |
| POST | `/api/generate` | Generate content using AI |
| POST | `/api/razorpay/create-order` | Payment gateway provider |
| POST | `/api/razorpay/verify-payment` | Payment validity checker |

---

## 🗂 Available Templates

| # | Template | Category |
|---|---|---|
| 1 | Blog Title | Blog |
| 2 | Blog Content | Blog |
| 3 | Blog Topic Ideas | Blog |
| 4 | Youtube SEO Title | YouTube Tools |
| 5 | Youtube Description | YouTube Tools |
| 6 | Youtube Tags | YouTube Tools |
| 7 | Rewrite Article (Plagiarism Free) | Rewriting Tool |
| 8 | Text Improver | Writing Assistant |
| 9 | Add Emojis to Text | Writing Assistant |
| 10 | Instagram Post Generator | Instagram |
| 11 | Instagram Hashtag Generator | Instagram |
| 12 | Instagram Post/Reel Idea | Instagram |
| 13 | English Grammar Check | English |
| 14 | Write Code | Coding |
| 15 | Explain Code | Coding |
| 16 | Code Bug Detector | Coding |
| 17 | Tagline Generator | Marketing |
| 18 | Product Description | Marketing |

---

## 🤝 Contributing

1. Fork the repository
2. Create a new branch (`feature/new-feature`)
3. Commit changes and push
4. Open a PR 🎉

---

## 👥 Author

**Manmohan Tripathi**

[![Email](https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:manmohantripathi38@gmail.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/manmohan-mani-tripathi-2b3a60256)
[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/manmohanTripathi)


---

## 📄 License

Built as a Personal Project — Making content creation accessible to every creator.

*From bloggers to developers to marketers — AI Content Generator has a tool for everyone.*
