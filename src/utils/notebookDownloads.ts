const GOOGLE_DRIVE_FILE_ID = /^[\w-]{10,}$/;

export const getDirectDownloadUrl = (sharedLink: string) => {
  let url: URL;
  try {
    url = new URL(sharedLink, window.location.origin);
  } catch {
    return sharedLink;
  }

  if (url.origin !== "https://drive.google.com") {
    return sharedLink;
  }

  const pathMatch = url.pathname.match(/\/file\/d\/([^/]+)/);
  const fileId = pathMatch?.[1] ?? url.searchParams.get("id");

  if (!fileId || !GOOGLE_DRIVE_FILE_ID.test(fileId)) {
    return sharedLink;
  }

  return `https://drive.google.com/uc?export=download&id=${encodeURIComponent(fileId)}`;
};

export const getDeviceType = (userAgent: string) => {
  if (/iPad|iPhone|iPod/i.test(userAgent)) return "iPad / iPhone";
  if (/Android/i.test(userAgent)) return "Android";
  return "Desktop";
};

export const logNotebookDownload = (product: { id: string; title: string }) => {
  const payload = JSON.stringify({ productId: product.id, title: product.title });

  try {
    if (navigator.sendBeacon) {
      const body = new Blob([payload], { type: "application/json" });
      if (navigator.sendBeacon("/api/notebooks/download", body)) return;
    }

    void fetch("/api/notebooks/download", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload,
      keepalive: true,
    }).catch(() => undefined);
  } catch {
    // Download analytics must never interrupt the file download.
  }
};
