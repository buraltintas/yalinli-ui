import OpenGraphImage from '@/app/opengraph-image';
export const dynamic = "force-static";

export { size, contentType } from '@/app/opengraph-image';

export default function TwitterImage() {
  return OpenGraphImage();
}
