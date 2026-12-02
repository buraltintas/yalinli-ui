import data from '@/archive/data.json';

// Site kapanırken canlı API'den alınan herkese açık içerik (scripts/export-archive.py).
// Yalnız sitede zaten görünen alanlar var; e-posta, telefon ve IP yok.
export type ArchiveComment = {
  id: string;
  body: string;
  authorDisplay: string;
  createdAt: string;
};

export type ArchiveEntry = {
  id: string;
  type: string;
  category: string;
  status: string;
  title: string;
  description: string;
  descriptionPreview: string;
  authorDisplay: string;
  createdAt: string;
  imageUrls: string[];
  comments: ArchiveComment[];
};

export type ArchivePetition = {
  id: string;
  title: string;
  description: string;
  signatureCount: number;
};

export const entries = data.entries as ArchiveEntry[];
export const petitions = data.petitions as ArchivePetition[];

export function findEntry(id: string) {
  return entries.find((entry) => entry.id === id) ?? null;
}

export const CLOSURE_NOTICE =
  'Bu proje, mahalle sakinleri tarafından yeterli ilgiyi görmediği ve işlerimden dolayı zaman ayıramadığım için durdurulmuştur. Destek olmak veya devam etmek isteyen olursa burak.altintas＠yahoo.com.tr mail adresime yazabilir.';
