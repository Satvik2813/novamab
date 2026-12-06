import { getImage } from "astro:assets";

const originals = import.meta.glob<{ default: ImageMetadata }>("/public/assets/**/*.webp");

export async function responsiveImage(src: string, widths: number[]) {
  const load = originals["/public" + src];
  if (!load) throw new Error("Unknown site image: " + src);
  const { default: image } = await load();
  const candidates = await Promise.all(widths.filter(w => w < image.width).map(async width => {
    const rendition = await getImage({ src: image, width, format: "webp", quality: 88 });
    return rendition.src + " " + width + "w";
  }));
  candidates.push(src + " " + image.width + "w");
  return { width: image.width, height: image.height, srcset: candidates.join(", ") };
}
