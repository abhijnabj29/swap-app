import React, { useState } from 'react';
import { codeFiles, staticHostingSetup } from '../frontendCodebase';
import { Copy, Check, FileCode, Server, Terminal, Laptop } from 'lucide-react';

export default function DevHub() {
  const [activeTab, setActiveTab ] = useState<'recipes' | 'hosting'>('recipes');
  const [selectedRecipeIndex, setSelectedRecipeIndex] = useState(0);
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const handleCopy = (text: string, identifier: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(identifier);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const currentRecipe = codeFiles[selectedRecipeIndex];

  return (
    <div className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-800 transition-colors" id="dev-hub-container">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between pb-6 border-b border-slate-200 dark:border-slate-800 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white flex items-center gap-2" id="dev-hub-heading">
            <Terminal className="text-indigo-600 dark:text-indigo-400 w-7 h-7" />
            Frontend Developer Laboratory & Deployment Hub
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            Browse fully functional, production-ready React state management, Next.js App Router dynamic structures, and static-site hosting recipes.
          </p>
        </div>

        {/* Global Hub Navigation */}
        <div className="flex bg-slate-200 dark:bg-slate-800 p-1 rounded-xl self-start lg:self-center" id="hub-tabs">
          <button
            id="tab-recipes"
            onClick={() => setActiveTab('recipes')}
            className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all ${
              activeTab === 'recipes'
                ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'
            }`}
          >
            <FileCode className="w-4 h-4" />
            React & Next.js Recipes ({codeFiles.length})
          </button>
          
          <button
            id="tab-hosting"
            onClick={() => setActiveTab('hosting')}
            className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all ${
              activeTab === 'hosting'
                ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'
            }`}
          >
            <Server className="w-4 h-4" />
            Static Web Hosting Guide
          </button>
        </div>
      </div>

      {activeTab === 'recipes' && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mt-6">
          {/* Frontend Files list sidebar */}
          <div className="lg:col-span-1 space-y-2 max-h-[500px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-slate-300 dark:scrollbar-thumb-slate-700">
            <span className="text-xs uppercase font-semibold text-slate-400 dark:text-slate-500 tracking-wider block px-2 pb-1">
              Architecture Files
            </span>
            {codeFiles.map((file, i) => (
              <button
                key={file.name}
                id={`recipe-btn-${i}`}
                onClick={() => setSelectedRecipeIndex(i)}
                className={`w-full text-left p-3 rounded-xl transition-all border flex flex-col gap-1 ${
                  selectedRecipeIndex === i
                    ? 'bg-indigo-50 dark:bg-indigo-950/40 border-indigo-200 dark:border-indigo-900/60 text-indigo-900 dark:text-indigo-200 shadow-sm'
                    : 'bg-white dark:bg-slate-800/50 border-slate-200 dark:border-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                <div className="flex items-center gap-1.5 font-mono text-xs font-semibold">
                  <FileCode className="w-3.5 h-3.5 text-indigo-500" />
                  {file.name}
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug line-clamp-2">
                  {file.description}
                </p>
              </button>
            ))}
          </div>

          {/* IDE editor window */}
          <div className="lg:col-span-3 flex flex-col bg-slate-900 border border-slate-950 rounded-xl overflow-hidden shadow-lg h-[500px]">
            <div className="flex justify-between items-center px-4 py-2.5 bg-slate-950 border-b border-slate-900 font-mono text-xs text-slate-400">
              <span className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-400"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>
                <span className="text-slate-300 select-all font-medium ml-2">{currentRecipe.name}</span>
              </span>
              <button
                id="copy-recipe-btn"
                onClick={() => handleCopy(currentRecipe.code, currentRecipe.name)}
                className="flex items-center gap-1 bg-slate-900 hover:bg-indigo-900/50 hover:text-indigo-200 transition-colors text-slate-400 px-2.5 py-1 rounded border border-slate-800 text-xs cursor-pointer"
              >
                {copiedText === currentRecipe.name ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-green-400" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy Template
                  </>
                )}
              </button>
            </div>

            <div className="flex-1 p-4 overflow-auto font-mono text-[12px] text-slate-300 bg-slate-900 whitespace-pre scrollbar-thin select-all">
              {currentRecipe.code}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'hosting' && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mt-6">
          <div className="lg:col-span-1 space-y-4">
            <div className="bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-950/40 p-4 rounded-xl">
              <h4 className="font-semibold text-slate-800 dark:text-slate-200 text-xs uppercase tracking-wider mb-2">
                Serverless Jamstack Hosting
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Static websites and single-page React apps run directly from global Edge Content Delivery Networks (CDNs), achieving sub-100ms loading speeds.
              </p>
            </div>
            
            <div className="bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-800/60 p-4 rounded-xl">
              <h4 className="font-semibold text-slate-800 dark:text-slate-200 text-xs uppercase tracking-wider mb-2 flex items-center gap-1">
                <Laptop className="w-3.5 h-3.5 text-indigo-500" /> Dynamic Advantages
              </h4>
              <ul className="text-xs text-slate-500 dark:text-slate-400 space-y-2 leading-relaxed">
                <li className="flex items-start gap-1">
                  <span className="text-indigo-500 mt-0.5">▪</span>
                  <span><b>Zero Server Overhead:</b> No physical virtual machines, SQL queries, or daemon engines to configure or patch.</span>
                </li>
                <li className="flex items-start gap-1">
                  <span className="text-indigo-500 mt-0.5">▪</span>
                  <span><b>Static Pre-rendering:</b> HTML generated ahead of time for blazing SEO performance.</span>
                </li>
                <li className="flex items-start gap-1">
                  <span className="text-indigo-500 mt-0.5">▪</span>
                  <span><b>Local State Integrity:</b> LocalStorage and IndexedDB power database operations right in the browse sandbox!</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-3 flex flex-col bg-slate-900 border border-slate-950 rounded-xl overflow-hidden shadow-lg h-[500px]">
            <div className="flex justify-between items-center px-4 py-2.5 bg-slate-950 border-b border-slate-900 font-mono text-xs text-slate-400">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                <span className="text-slate-300 font-medium">static_site_hosting_readme.md</span>
              </span>
              <button
                id="copy-hosting-btn"
                onClick={() => handleCopy(staticHostingSetup, 'hosting_setup')}
                className="flex items-center gap-1 bg-slate-900 hover:bg-indigo-900/50 hover:text-indigo-200 transition-colors text-slate-400 px-2.5 py-1 rounded border border-slate-800 text-xs cursor-pointer"
              >
                {copiedText === 'hosting_setup' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-green-400" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy Guide
                  </>
                )}
              </button>
            </div>

            <div className="flex-1 p-4 overflow-auto font-mono text-[12px] text-slate-300 bg-slate-900 whitespace-pre scrollbar-thin select-all">
              {staticHostingSetup}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
