import Image from "next/image";
import type { Project } from "@/lib/types";

type ProjectPreviewProps = {
  preview: Project["preview"];
  wide?: boolean;
};

export default function ProjectPreview({
  preview,
  wide = false,
}: ProjectPreviewProps) {
  const ratio = wide ? "aspect-video" : "aspect-[2/1]";

  if (!preview) return null;

  if (preview.type === "video") {
    return (
      <div
        className={`${ratio} w-full overflow-hidden border-b border-line bg-white`}
      >
        <video
          src={preview.src}
          aria-label={preview.alt}
          className="h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        />
      </div>
    );
  }

  return (
    <div
      className={`relative ${ratio} w-full overflow-hidden border-b border-line bg-white`}
    >
      <Image
        src={preview.src}
        alt={preview.alt}
        fill
        sizes={wide ? "100vw" : "(min-width: 768px) 50vw, 100vw"}
        className="object-cover"
      />
    </div>
  );
}