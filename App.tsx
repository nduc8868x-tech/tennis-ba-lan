import React, { useState, useCallback } from 'react';
import { InputPanel } from './components/InputPanel';
import { OutputPanel } from './components/OutputPanel';
import { generateYoutubeScript, GeneratedContent } from './services/geminiService';

const App: React.FC = () => {
  const [articleContent, setArticleContent] = useState<string>('');
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateScript = useCallback(async () => {
    if (!articleContent.trim()) {
      setError('Please paste an article before generating.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedContent(null);

    try {
      const content = await generateYoutubeScript(articleContent);
      setGeneratedContent(content);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Failed to generate script: ${errorMessage}`);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [articleContent]);

  return (
    <div className="min-h-screen bg-brand-dark text-gray-200 font-sans">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white">
            <span className="text-brand-lime">Tennis</span> Script Pro
          </h1>
          <p className="text-gray-400 mt-2">
            Transform Polish tennis articles into compelling YouTube narratives.
          </p>
        </header>
        
        {error && (
            <div className="bg-red-900/50 border border-red-700 text-red-200 px-4 py-3 rounded-lg relative mb-6" role="alert">
                <strong className="font-bold">Error: </strong>
                <span className="block sm:inline">{error}</span>
            </div>
        )}

        <main className="grid grid-cols-1 md:grid-cols-2 md:gap-8 gap-y-8">
          <InputPanel
            articleContent={articleContent}
            setArticleContent={setArticleContent}
            onGenerate={handleGenerateScript}
            isLoading={isLoading}
          />
          <OutputPanel
            generatedContent={generatedContent}
            isLoading={isLoading}
          />
        </main>

        <footer className="text-center mt-12 text-gray-500 text-sm">
            <p>Powered by Google Gemini</p>
        </footer>
      </div>
    </div>
  );
};

export default App;