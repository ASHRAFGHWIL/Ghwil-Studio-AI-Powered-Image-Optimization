
import React from 'react';
import { DownloadFormat } from '../types';
import { DownloadIcon } from './icons/DownloadIcon';

interface ImagePreviewProps {
  originalImage: string | null;
  optimizedImage: string | null;
  isLoading: boolean;
  downloadFormat: DownloadFormat;
  onDownloadFormatChange: (format: DownloadFormat) => void;
  onDownload: () => void;
}

const ImageBox: React.FC<{ title: string; imageUrl: string | null; isLoading?: boolean }> = ({ title, imageUrl, isLoading = false }) => (
  <div className="flex-1 flex flex-col">
    <h3 className="text-center font-semibold text-lg text-gray-300 mb-2">{title}</h3>
    <div className="aspect-square w-full bg-gray-800 rounded-lg flex items-center justify-center border-2 border-gray-700 overflow-hidden">
      {isLoading ? (
        <div className="flex flex-col items-center justify-center text-gray-400">
          <svg className="animate-spin h-10 w-10 text-indigo-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="mt-4 text-lg">AI is working its magic...</p>
        </div>
      ) : imageUrl ? (
        <img src={imageUrl} alt={title} className="w-full h-full object-contain" />
      ) : (
        <div className="text-center text-gray-500 p-4">
          <p>{title === 'Original' ? 'Upload an image to get started' : 'Your optimized image will appear here'}</p>
        </div>
      )}
    </div>
  </div>
);

export const ImagePreview: React.FC<ImagePreviewProps> = ({
  originalImage,
  optimizedImage,
  isLoading,
  downloadFormat,
  onDownloadFormatChange,
  onDownload,
}) => {
  return (
    <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-4 h-full flex flex-col">
      <h2 className="text-lg font-semibold text-gray-300 mb-4 text-center">3. Preview & Download</h2>
      <div className="flex-grow flex flex-col md:flex-row gap-4">
        <ImageBox title="Original" imageUrl={originalImage} />
        <ImageBox title="Optimized" imageUrl={optimizedImage} isLoading={isLoading} />
      </div>
      <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-400">Format:</span>
          <div className="flex rounded-lg bg-gray-700 p-1">
            <button
              onClick={() => onDownloadFormatChange('png')}
              disabled={!optimizedImage}
              className={`px-3 py-1 text-sm rounded-md transition ${downloadFormat === 'png' ? 'bg-indigo-600 text-white' : 'text-gray-300 hover:bg-gray-600'} disabled:opacity-50`}
            >
              PNG
            </button>
            <button
              onClick={() => onDownloadFormatChange('jpg')}
              disabled={!optimizedImage}
              className={`px-3 py-1 text-sm rounded-md transition ${downloadFormat === 'jpg' ? 'bg-indigo-600 text-white' : 'text-gray-300 hover:bg-gray-600'} disabled:opacity-50`}
            >
              JPG
            </button>
          </div>
        </div>
        <button
          onClick={onDownload}
          disabled={!optimizedImage || isLoading}
          className="w-full sm:w-auto flex items-center justify-center gap-2 bg-green-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-green-700 disabled:bg-green-900 disabled:text-gray-400 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
        >
          <DownloadIcon />
          Download Image
        </button>
      </div>
    </div>
  );
};
