
import React from 'react';
import { LightingStyle, CameraAngle } from '../types';
import { LIGHTING_STYLES, CAMERA_ANGLES } from '../constants';
import { SparklesIcon } from './icons/SparklesIcon';

interface ControlPanelProps {
  lighting: LightingStyle;
  onLightingChange: (style: LightingStyle) => void;
  cameraAngle: CameraAngle;
  onCameraAngleChange: (angle: CameraAngle) => void;
  backgroundDescription: string;
  onBackgroundDescriptionChange: (description: string) => void;
  onOptimize: () => void;
  isLoading: boolean;
  isImageUploaded: boolean;
}

const SelectInput: React.FC<{
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: { label: string; value: string }[];
  disabled: boolean;
}> = ({ label, value, onChange, options, disabled }) => (
  <div>
    <label className="block text-sm font-medium text-gray-400 mb-2">{label}</label>
    <select
      value={value}
      onChange={onChange}
      disabled={disabled}
      className="w-full bg-gray-700 border border-gray-600 rounded-lg py-2 px-3 text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  </div>
);

export const ControlPanel: React.FC<ControlPanelProps> = ({
  lighting,
  onLightingChange,
  cameraAngle,
  onCameraAngleChange,
  backgroundDescription,
  onBackgroundDescriptionChange,
  onOptimize,
  isLoading,
  isImageUploaded,
}) => {
  return (
    <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-4">
      <h2 className="text-lg font-semibold text-gray-300 mb-4">2. Choose Options</h2>
      <div className="space-y-6">
        <SelectInput
          label="Lighting Style"
          value={lighting}
          onChange={(e) => onLightingChange(e.target.value as LightingStyle)}
          options={LIGHTING_STYLES}
          disabled={!isImageUploaded}
        />
        <SelectInput
          label="Camera Angle"
          value={cameraAngle}
          onChange={(e) => onCameraAngleChange(e.target.value as CameraAngle)}
          options={CAMERA_ANGLES}
          disabled={!isImageUploaded}
        />
        <div>
          <label htmlFor="background-desc" className="block text-sm font-medium text-gray-400 mb-2">
            Optional Background
          </label>
          <input
            id="background-desc"
            type="text"
            value={backgroundDescription}
            onChange={(e) => onBackgroundDescriptionChange(e.target.value)}
            disabled={!isImageUploaded}
            placeholder="e.g., a modern living room"
            className="w-full bg-gray-700 border border-gray-600 rounded-lg py-2 px-3 text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition disabled:opacity-50 disabled:cursor-not-allowed"
          />
        </div>
        <button
          onClick={onOptimize}
          disabled={!isImageUploaded || isLoading}
          className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 disabled:bg-indigo-900 disabled:text-gray-400 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Optimizing...
            </>
          ) : (
            <>
              <SparklesIcon />
              Optimize Image
            </>
          )}
        </button>
      </div>
    </div>
  );
};
