/**
 * Helpers for sending cake reference images alongside WhatsApp order inquiries.
 * Pre-converting uploaded images to PNG lets clipboard copy and Web Share
 * execute inside the submit gesture without triggering popup blockers.
 */

export async function convertImageFileToPngBlob(file: File): Promise<Blob | null> {
  if (typeof window === "undefined") return null;
  if (file.type === "image/png") return file;

  return new Promise((resolve) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();

    img.onload = () => {
      try {
        const maxSide = 1200;
        const scale = Math.min(1, maxSide / Math.max(img.width || 1, img.height || 1));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          URL.revokeObjectURL(objectUrl);
          resolve(null);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        canvas.toBlob(
          (blob) => {
            URL.revokeObjectURL(objectUrl);
            resolve(blob);
          },
          "image/png",
          0.92,
        );
      } catch {
        URL.revokeObjectURL(objectUrl);
        resolve(null);
      }
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(null);
    };

    img.src = objectUrl;
  });
}

export async function copyPngBlobToClipboard(pngBlob: Blob | null): Promise<boolean> {
  if (
    typeof window === "undefined" ||
    !pngBlob ||
    !navigator.clipboard?.write ||
    typeof ClipboardItem === "undefined"
  ) {
    return false;
  }

  try {
    await navigator.clipboard.write([new ClipboardItem({ "image/png": pngBlob })]);
    return true;
  } catch {
    return false;
  }
}

export function canNativeShareImageFile(file: File | null): boolean {
  if (typeof window === "undefined" || !file || typeof navigator.canShare !== "function") {
    return false;
  }
  try {
    return navigator.canShare({ files: [file] });
  } catch {
    return false;
  }
}

export async function nativeShareImageWithText(file: File, text: string): Promise<"shared" | "cancelled" | "unsupported"> {
  if (!canNativeShareImageFile(file) || typeof navigator.share !== "function") {
    return "unsupported";
  }

  try {
    await navigator.share({
      files: [file],
      title: "Custom Cake Enquiry — Karshni Bakers",
      text,
    });
    return "shared";
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") {
      return "cancelled";
    }
    return "unsupported";
  }
}
