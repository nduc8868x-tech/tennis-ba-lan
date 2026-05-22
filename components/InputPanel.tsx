
import React from 'react';

interface InputPanelProps {
  articleContent: string;
  setArticleContent: (content: string) => void;
  onGenerate: () => void;
  isLoading: boolean;
}

export const InputPanel: React.FC<InputPanelProps> = ({ articleContent, setArticleContent, onGenerate, isLoading }) => {
  return (
    <div className="flex flex-col h-full bg-brand-light-dark p-6 rounded-lg shadow-lg">
      <label htmlFor="article-input" className="text-xl font-semibold mb-4 text-white">
        Paste Your Tennis Article Here
      </label>
      <textarea
        id="article-input"
        value={articleContent}
        onChange={(e) => setArticleContent(e.target.value)}
        placeholder="Paste the original article content..."
        className="flex-grow bg-gray-900 text-gray-300 p-4 rounded-md border border-brand-gray focus:ring-2 focus:ring-brand-lime focus:border-brand-lime transition-shadow duration-200 resize-none min-h-[400px] md:min-h-[500px]"
        disabled={isLoading}
      />
      <button
        onClick={onGenerate}
        disabled={isLoading || !articleContent.trim()}
        className="mt-6 w-full bg-brand-lime text-brand-dark font-bold py-3 px-4 rounded-lg hover:bg-lime-400 focus:outline-none focus:ring-4 focus:ring-lime-500/50 transition-all duration-300 disabled:bg-brand-gray disabled:cursor-not-allowed flex items-center justify-center"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-brand-dark" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Generating...
          </>
        ) : (
          'Generate Script'
        )}
      </button>
    </div>
  );
};
