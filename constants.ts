
import { LightingStyle, CameraAngle } from './types';

export const LIGHTING_STYLES: { label: string; value: LightingStyle }[] = [
  { label: 'Natural Light', value: LightingStyle.NATURAL },
  { label: 'Studio Lighting', value: LightingStyle.STUDIO },
  { label: 'Golden Hour', value: LightingStyle.GOLDEN_HOUR },
  { label: 'Blue Hour', value: LightingStyle.BLUE_HOUR },
  { label: 'Cinematic', value: LightingStyle.CINEMATIC },
  { label: 'Dramatic', value: LightingStyle.DRAMATIC },
];

export const CAMERA_ANGLES: { label: string; value: CameraAngle }[] = [
  { label: 'Front View', value: CameraAngle.FRONT },
  { label: 'Side View', value: CameraAngle.SIDE },
  { label: 'Top View', value: CameraAngle.TOP },
  { label: '45° Angle', value: CameraAngle.FORTY_FIVE },
  { label: 'Close-up', value: CameraAngle.CLOSE_UP },
  { label: 'Macro Shot', value: CameraAngle.MACRO },
];
