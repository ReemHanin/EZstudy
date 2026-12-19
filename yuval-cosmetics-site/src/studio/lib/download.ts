/** הורדת קובץ טקסט או בינארי מהדפדפן. */
export function downloadBlob(name: string, blob: Blob): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadText(name: string, content: string, type = "text/plain;charset=utf-8"): void {
  downloadBlob(name, new Blob([content], { type }));
}
