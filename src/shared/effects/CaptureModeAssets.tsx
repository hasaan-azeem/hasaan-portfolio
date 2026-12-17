import { useEffect } from "react";

export default function CaptureModeAssets() {
  useEffect(() => {
    let cancelled = false;

    const prepare = async () => {
      await new Promise<void>((resolve) => {
        window.requestAnimationFrame(() => resolve());
      });

      const images = Array.from(document.images);
      images.forEach((image) => {
        image.loading = "eager";
      });

      const results = await Promise.allSettled(
        images.map((image) => image.decode()),
      );
      const failedImages = results.flatMap((result, index) =>
        result.status === "rejected"
          ? [images[index].currentSrc || images[index].src]
          : [],
      );

      if (failedImages.length > 0) {
        console.error("Capture mode could not decode these images:", failedImages);
      }

      await document.fonts.ready;
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          if (!cancelled) {
            document.documentElement.dataset.captureReady = "true";
          }
        });
      });
    };

    void prepare();

    return () => {
      cancelled = true;
      delete document.documentElement.dataset.captureReady;
    };
  }, []);

  return null;
}
