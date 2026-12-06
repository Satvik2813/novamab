import { getImage } from "astro:assets";

const originals = import.meta.glob<{ default: ImageMetadata }>("/public/assets/**/*.webp");

export async function responsiveImage(src: string, widths: number[]) {
  const load = originals["/public" + src];
  if (!load) throw new Error("Unknown site image: " + src);
  const { default: image } = await load();
  // The microscopy thumbnails link to separate, full-resolution research images.
  const isMicrograph = src.startsWith("/assets/ihc/");
  const selected = widths.filter(w => w < image.width);
  if (isMicrograph && image.width <= Math.max(...widths)) selected.push(image.width);
  const candidates = await Promise.all(selected.map(async width => {
    const rendition = await getImage({ src: image, width, format: "webp", quality: isMicrograph ? 80 : 88 });
    return rendition.src + " " + width + "w";
  }));
  if (!isMicrograph) candidates.push(src + " " + image.width + "w");
  return { width: image.width, height: image.height, srcset: candidates.join(", ") };
}
