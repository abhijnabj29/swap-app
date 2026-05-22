export interface CodeFile {
  name: string;
  description: string;
  code: string;
}

export const codeFiles: CodeFile[] = [
  {
    name: "ReactGlobalStateContext.tsx",
    description: "Elegant React context implementation with persistent LocalStorage synchronizer, fully typed with TypeScript.",
    code: `import React, { createContext, useContext, useState, useEffect } from 'react';

interface AppState {
  theme: 'light' | 'dark';
  userXp: number;
  completedLessons: number[];
}

interface AppContextType {
  state: AppState;
  toggleTheme: () => void;
  addXp: (amount: number) => void;
  completeLesson: (lessonId: number) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem('swap_app_state');
    return saved ? JSON.parse(saved) : {
      theme: 'light',
      userXp: 100,
      completedLessons: []
    };
  });

  useEffect(() => {
    localStorage.setItem('swap_app_state', JSON.stringify(state));
  }, [state]);

  const toggleTheme = () => {
    setState(prev => ({ ...prev, theme: prev.theme === 'light' ? 'dark' : 'light' }));
  };

  const addXp = (amount: number) => {
    setState(prev => ({ ...prev, userXp: prev.userXp + amount }));
  };

  const completeLesson = (lessonId: number) => {
    setState(prev => {
      if (prev.completedLessons.includes(lessonId)) return prev;
      return {
        ...prev,
        completedLessons: [...prev.completedLessons, lessonId],
        userXp: prev.userXp + 50
      };
    });
  };

  return (
    <AppContext.Provider value={{ state, toggleTheme, addXp, completeLesson }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppState = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppState must be used within an AppStateProvider');
  return context;
};`
  },
  {
    name: "NextjsAppRouterDynamicRoute.tsx",
    description: "A Next.js App Router dynamic page route using Static Site Generation (generateStaticParams) and dynamic API route handler.",
    code: `// app/lessons/[slug]/page.tsx
import React from 'react';
import { notFound } from 'next/navigation';

interface Lesson {
  slug: string;
  title: string;
  content: string;
}

const lessonsData: Record<string, Lesson> = {
  'react-context': {
    slug: 'react-context',
    title: 'Mastering React Context & State',
    content: 'React context provides a clean way to pass data down without prop drilling...'
  },
  'nextjs-app-router': {
    slug: 'nextjs-app-router',
    title: 'Deciphering the Next.js App Router Layouts',
    content: 'Dynamic routing and advanced pre-rendering can optimize SEO metrics drastically...'
  }
};

// SSG static route generation parameters
export async function generateStaticParams() {
  return Object.values(lessonsData).map(lesson => ({
    slug: lesson.slug
  }));
}

interface PageProps {
  params: {
    slug: string;
  };
}

export default async function LessonDetail({ params }: PageProps) {
  const lesson = lessonsData[params.slug];
  
  if (!lesson) {
    notFound();
  }

  return (
    <article className="max-w-3xl mx-auto py-12 px-6">
      <header className="border-b pb-6 mb-8">
        <span className="text-xs uppercase tracking-widest text-[#4f46e5] font-bold">
          Published Lecture Series
        </span>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white mt-1">
          {lesson.title}
        </h1>
      </header>
      
      <div className="prose dark:prose-invert text-slate-700 leading-relaxed">
        <p>{lesson.content}</p>
      </div>
    </article>
  );
}`
  },
  {
    name: "TailwindFluidTheme.ts",
    description: "Configuring Tailwind CSS for dynamic dark/light mode switching, high contrast, and responsive typographic fluid systems.",
    code: `// tailwind.config.ts / src/index.css
import type { Config } from 'tailwindcss';

const tailwindConfig: Config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f5f3ff',
          100: '#ede9fe',
          500: '#6366f1',
          600: '#4f46e5',
          900: '#312e81',
        },
        slate: {
          850: '#1e293b',
          950: '#0f172a'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'fluid-xl': 'clamp(1.5rem, 4vw, 2.5rem)',
      }
    }
  },
  plugins: [],
};

export default tailwindConfig;`
  }
];

export const staticHostingSetup = `# Hosting Deployment Guide for Frontend Static Sites

How to deploy this React/Vite/Next.js static application easily using modern hosting providers for fast edge delivery:

## Deploying on Vercel
1. Run \`npm run build\` to ensure your assets compile correctly.
2. Install the Vercel CLI globally: \`npm install -g vercel\`
3. Type \`vercel\` inside the project directory and login to map resources.
4. Set the publish directory to \`dist\` (for Vite projects) or let Vercel handle the built output automatically.

## Deploying on Netlify
1. Build static output files: \`npm run build\` - this populates the \`dist/\` local repository.
2. Run \`netlify deploy\` or link a GitHub Repository to initialize continuous deployment.
3. Define build command as \`npm run build\` and publish directory as \`dist\`.

## Running locally on Port 3000
1. Ensure dependencies are populated by running \`npm install\`.
2. Boot the development system via \`npm run dev\`.
3. The platform binds the host mapping and launches server feedback loops instantly.
`;
