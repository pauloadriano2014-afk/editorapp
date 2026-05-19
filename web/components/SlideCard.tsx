import React from 'react';

interface SlideProps {
  title: string;
  content: string;
  imagePlaceholder?: string;
}

export default function SlideCard({ title, content, imagePlaceholder }: SlideProps) {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 w-full min-w-[320px] max-w-sm aspect-[4/5] flex flex-col justify-center items-center text-center shadow-lg hover:border-green-400 transition-colors shrink-0">
      <h2 className="text-2xl font-bold text-white mb-4">{title}</h2>
      <p className="text-slate-300 text-lg mb-6">{content}</p>
      
      {imagePlaceholder && (
        <div className="w-full h-40 bg-slate-700 rounded-lg flex items-center justify-center border border-dashed border-slate-500">
          <span className="text-slate-400 text-sm px-4">📸 {imagePlaceholder}</span>
        </div>
      )}
    </div>
  );
}