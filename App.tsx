
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { ControlPanel } from './components/ControlPanel';
import { ImagePreview } from './components/ImagePreview';
import { optimizeImage } from './services/geminiService';
import { LightingStyle, CameraAngle, DownloadFormat } from './types';
import { LIGHTING_STYLES, CAMERA_ANGLES } from './constants';

function App() {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [originalMimeType, setOriginalMimeType] = useState<string | null>(null);
  const [optimizedImage, setOptimizedImage] = useState<string | null>(null);
  const [lighting, setLighting] = useState<LightingStyle>(LIGHTING_STYLES[0].value);
  const [cameraAngle, setCameraAngle] = useState<CameraAngle>(CAMERA_ANGLES[0].value);
  const [backgroundDescription, setBackgroundDescription] = useState<string>('');
  const [downloadFormat, setDownloadFormat] = useState<DownloadFormat>('png');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setOriginalImage(reader.result as string);
      setOriginalMimeType(file.type);
      setOptimizedImage(null);
      setError(null);
    };
    reader.onerror = () => {
      setError("Failed to read the image file.");
    };
    reader.readAsDataURL(file);
  };
  
  const handleOptimize = useCallback(async () => {
    if (!originalImage || !originalMimeType) {
      setError("Please upload an image first.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setOptimizedImage(null);

    try {
      // remove the data URL prefix e.g. "data:image/png;base64,"
      const base64Data = originalImage.split(',')[1];
      const result = await optimizeImage(base64Data, originalMimeType, lighting, cameraAngle, backgroundDescription, downloadFormat);
      if (result) {
        setOptimizedImage(`data:image/${downloadFormat};base64,${result}`);
      } else {
        throw new Error("The API did not return an image.");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred during optimization.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [originalImage, originalMimeType, lighting, cameraAngle, backgroundDescription, downloadFormat]);

  const handleDownload = () => {
    if (!optimizedImage) return;
    const link = document.createElement('a');
    link.href = optimizedImage;
    link.download = `ghwil-studio-optimized.${downloadFormat}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };


  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      <main className="container mx-auto px-4 py-8">
        <Header />
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 space-y-8">
            <ImageUploader onImageUpload={handleImageUpload} originalImage={originalImage} />
            <ControlPanel
              lighting={lighting}
              onLightingChange={setLighting}
              cameraAngle={cameraAngle}
              onCameraAngleChange={setCameraAngle}
              backgroundDescription={backgroundDescription}
              onBackgroundDescriptionChange={setBackgroundDescription}
              onOptimize={handleOptimize}
              isLoading={isLoading}
              isImageUploaded={!!originalImage}
            />
          </div>
          <div className="lg:col-span-8">
             <ImagePreview
              originalImage={originalImage}
              optimizedImage={optimizedImage}
              isLoading={isLoading}
              downloadFormat={downloadFormat}
              onDownloadFormatChange={setDownloadFormat}
              onDownload={handleDownload}
            />
            {error && (
              <div className="mt-4 p-4 bg-red-900/50 border border-red-700 text-red-300 rounded-lg text-center">
                <p><strong>Error:</strong> {error}</p>
              </div>
            )}
          </div>
        </div>
      </main>
      <footer className="text-center py-4 text-gray-500 text-sm">
        <p>Powered by Gemini API. Ghwil Studio &copy; 2024</p>
      </footer>
    </div>
  );
}

export default App;
