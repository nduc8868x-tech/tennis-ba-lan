import React from 'react';
import { GeneratedContent } from '../services/geminiService';
import { CopyButton } from './CopyButton';

interface OutputPanelProps {
  generatedContent: GeneratedContent | null;
  isLoading: boolean;
}

const MetadataSection: React.FC<{ title: string; text: string; children?: React.ReactNode }> = ({ title, text, children }) => (
    <section className="mb-6">
        <div className="flex justify-between items-center mb-2">
            <h3 className="text-lg font-semibold text-brand-lime">{title}</h3>
            {text && <CopyButton textToCopy={text} />}
        </div>
        <div className="bg-brand-dark p-3 rounded-md text-gray-300">
            {children || <p className="text-sm leading-relaxed">{text}</p>}
        </div>
    </section>
);


export const OutputPanel: React.FC<OutputPanelProps> = ({ generatedContent, isLoading }) => {
  
  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="space-y-6 animate-pulse">
          <div>
            <div className="h-6 bg-brand-gray rounded w-1/3 mb-4"></div>
            <div className="space-y-3 p-4 bg-brand-dark rounded-md">
                <div className="h-4 bg-brand-gray rounded w-full"></div>
                <div className="h-4 bg-brand-gray rounded w-full"></div>
                <div className="h-4 bg-brand-gray rounded w-5/6"></div>
                <div className="h-4 bg-brand-gray rounded w-3/4"></div>
            </div>
          </div>
          <div>
            <div className="h-6 bg-brand-gray rounded w-1/4 mb-4"></div>
            <div className="space-y-4">
                <div className="h-10 bg-brand-dark rounded w-full"></div>
                <div className="h-10 bg-brand-dark rounded w-full"></div>
                <div className="h-8 bg-brand-dark rounded w-1/2 mt-4"></div>
            </div>
          </div>
        </div>
      );
    }
    if (generatedContent) {
      return (
        <>
            <section className="mb-8">
                <div className="flex justify-between items-center mb-2">
                    <h3 className="text-lg font-semibold text-brand-lime">YouTube Script</h3>
                    <CopyButton textToCopy={generatedContent.script} />
                </div>
                <div className="bg-brand-dark p-4 rounded-md max-h-[400px] overflow-y-auto">
                     <p className="whitespace-pre-wrap text-gray-300 leading-relaxed">
                        {generatedContent.script}
                    </p>
                </div>
            </section>
            
            <h2 className="text-2xl font-bold text-white mb-4 border-b border-brand-gray pb-2">Video Metadata</h2>

            <section className="mb-6">
                <h3 className="text-lg font-semibold text-brand-lime mb-2">Suggested Titles</h3>
                <ol className="list-decimal list-inside space-y-3">
                    {generatedContent.titles.map((title, index) => (
                        <li key={index} className="p-3 bg-brand-dark rounded-md text-sm">
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="text-gray-200">{title.polish}</p>
                                    <p className="text-gray-400 text-xs italic mt-1">"{title.vietnamese}"</p>
                                </div>
                                <div className="ml-2 shrink-0">
                                    <CopyButton textToCopy={title.polish} />
                                </div>
                            </div>
                        </li>
                    ))}
                </ol>
            </section>

            <section className="mb-6">
                <h3 className="text-lg font-semibold text-brand-lime mb-2">Suggested Thumbnail Texts</h3>
                <ol className="list-decimal list-inside space-y-3">
                    {generatedContent.thumbnailTexts.map((thumb, index) => (
                        <li key={index} className="p-3 bg-brand-dark rounded-md text-sm">
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="text-gray-200">{thumb.polish}</p>
                                    <p className="text-gray-400 text-xs italic mt-1">"{thumb.vietnamese}"</p>
                                </div>
                                <div className="ml-2 shrink-0">
                                    <CopyButton textToCopy={thumb.polish} />
                                </div>
                            </div>
                        </li>
                    ))}
                </ol>
            </section>
            
            <MetadataSection title="Video Description" text={generatedContent.description} />
            <MetadataSection title="Tags" text={generatedContent.tags} />
            <MetadataSection title="Pinned Comment" text={generatedContent.pinnedComment} />
        </>
      );
    }
    return (
      <div className="text-center text-gray-500 flex flex-col items-center justify-center h-full">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <p className="font-semibold">Your generated content will appear here.</p>
        <p className="text-sm">Enter an article and click "Generate Script" to begin.</p>
      </div>
    );
  };
  
  return (
    <div className="relative bg-brand-light-dark p-6 rounded-lg shadow-lg min-h-[464px] md:min-h-[564px]">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-white">Generated Content</h2>
      </div>
      <div className="bg-gray-900 p-4 rounded-md h-[calc(100%-4rem)] overflow-y-auto">
        {renderContent()}
      </div>
    </div>
  );
};