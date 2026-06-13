import { create } from 'zustand';

interface Folder {
  id: string;
  name: string;
  parentId: string | null;
}

interface FileItem {
  id: string;
  name: string;
  originalName: string;
  size: string;
  mimeType: string;
  folderId: string | null;
  createdAt: string;
}

interface FileState {
  folders: Folder[];
  files: FileItem[];
  currentFolderId: string | null;
  setFolders: (folders: Folder[]) => void;
  setFiles: (files: FileItem[]) => void;
  setCurrentFolder: (folderId: string | null) => void;
}

export const useFileStore = create<FileState>((set) => ({
  folders: [],
  files: [],
  currentFolderId: null,
  setFolders: (folders) => set({ folders }),
  setFiles: (files) => set({ files }),
  setCurrentFolder: (currentFolderId) => set({ currentFolderId }),
}));
