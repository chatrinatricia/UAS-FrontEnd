// Pembaca file gambar untuk form admin (hero & Pengenalan).
// Hasilnya string "data:image/...;base64,..." yang disimpan langsung di kolom teks database,
// sama seperti editor Rekomendasi Tempat.
export const IMAGE_ACCEPT = "image/jpeg,image/png,image/webp";
export const MAX_IMAGE_KB = 300;

export function readImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!IMAGE_ACCEPT.split(",").includes(file.type)) {
      reject(new Error("Format harus JPG, PNG, atau WebP."));
      return;
    }
    if (file.size > MAX_IMAGE_KB * 1024) {
      reject(new Error(`Ukuran gambar maksimal ${MAX_IMAGE_KB} KB.`));
      return;
    }
    const reader = new FileReader();
    reader.onload = () =>
      typeof reader.result === "string"
        ? resolve(reader.result)
        : reject(new Error("Gagal membaca gambar."));
    reader.onerror = () => reject(new Error("Gagal membaca gambar."));
    reader.readAsDataURL(file);
  });
}