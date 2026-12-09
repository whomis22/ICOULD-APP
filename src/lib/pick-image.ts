import * as ImagePicker from 'expo-image-picker';

import type { ImageInput } from './types';

export type PickedImage = ImageInput & { uri: string };

const toMediaType = (mime?: string | null): ImageInput['mediaType'] =>
  mime === 'image/png' || mime === 'image/webp' || mime === 'image/gif' ? mime : 'image/jpeg';

/** Opens the camera or photo library. Returns the image, null if cancelled, or an error message. */
export async function pickImage(source: 'camera' | 'library'): Promise<PickedImage | null | string> {
  const opts: ImagePicker.ImagePickerOptions = { mediaTypes: ['images'], quality: 0.6, base64: true };
  if (source === 'camera') {
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) return 'Camera access is off. You can turn it on in Settings.';
  }
  const res = source === 'camera' ? await ImagePicker.launchCameraAsync(opts) : await ImagePicker.launchImageLibraryAsync(opts);
  const asset = res.canceled ? null : res.assets[0];
  if (!asset?.base64) return null;
  return { uri: asset.uri, base64: asset.base64, mediaType: toMediaType(asset.mimeType) };
}
