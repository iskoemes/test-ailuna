import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Plus, Upload, Folder as FolderIcon, File as FileIcon, MoreVertical, Download, Trash } from 'lucide-react';
import api from '../services/api';
import { useFileStore } from '../store/useFileStore';
import Modal from '../components/Modal';

const Dashboard = () => {
  const { id } = useParams();
  const { folders, files, setFolders, setFiles, setCurrentFolder } = useFileStore();
  const [loading, setLoading] = useState(true);
  
  // Modal states
  const [isFolderModalOpen, setIsFolderModalOpen] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [itemToDelete, setItemToDelete] = useState<{ id: string; type: 'file' | 'folder' } | null>(null);

  useEffect(() => {
    setCurrentFolder(id || null);
    fetchData();
  }, [id]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [foldersRes, filesRes] = await Promise.all([
        api.get(`/folders?parentId=${id || ''}`),
        api.get(`/files?folderId=${id || ''}`),
      ]);
      setFolders(foldersRes.data);
      setFiles(filesRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateFolder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFolderName.trim()) return;
    try {
      await api.post('/folders', { name: newFolderName, parentId: id || null });
      setNewFolderName('');
      setIsFolderModalOpen(false);
      fetchData();
    } catch (err) {
      alert('Не удалось создать папку');
    }
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);
    if (id) formData.append('folderId', id);

    try {
      await api.post('/files/upload', formData);
      fetchData();
    } catch (err) {
      alert('Ошибка при загрузке');
    }
  };

  const handleDeleteFile = (fileId: string) => {
    setItemToDelete({ id: fileId, type: 'file' });
  };

  const handleDeleteFolder = (folderId: string) => {
    setItemToDelete({ id: folderId, type: 'folder' });
  };

  const confirmDelete = async () => {
    if (!itemToDelete) return;
    try {
      if (itemToDelete.type === 'file') {
        await api.delete(`/files/${itemToDelete.id}`);
      } else {
        await api.delete(`/folders/${itemToDelete.id}`);
      }
      setItemToDelete(null);
      fetchData();
    } catch (err) {
      alert('Ошибка при удалении');
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Мои файлы</h1>
          <p className="text-slate-500 text-sm">Управляйте и организуйте свой контент</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setIsFolderModalOpen(true)} 
            className="btn-secondary flex items-center gap-2 bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-50 transition-all font-medium"
          >
            <Plus size={18} />
            Новая папка
          </button>
          <label className="btn-primary flex items-center gap-2 cursor-pointer py-2 px-4 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-all font-medium">
            <Upload size={18} />
            Загрузить файл
            <input type="file" className="hidden" onChange={handleUpload} />
          </label>
        </div>
      </div>

      <div>
        <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Папки</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {folders.map((folder) => (
            <div key={folder.id} className="card group flex items-center justify-between">
              <Link to={`/folder/${folder.id}`} className="flex items-center gap-3 overflow-hidden">
                <FolderIcon className="text-blue-500 fill-blue-500/10" size={24} />
                <span className="truncate font-medium text-slate-700">{folder.name}</span>
              </Link>
              <button 
                onClick={() => handleDeleteFolder(folder.id)}
                className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-50 text-slate-400 hover:text-red-500 rounded transition-all"
              >
                <Trash size={16} />
              </button>
            </div>
          ))}
          {folders.length === 0 && !loading && <p className="text-slate-400 text-sm italic col-span-full">Папок пока нет</p>}
        </div>
      </div>

      <div>
        <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Файлы</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {files.map((file) => (
            <div key={file.id} className="card group space-y-3">
              <div className="flex items-start justify-between">
                <div className="p-3 bg-slate-50 rounded-lg text-blue-500 group-hover:bg-blue-50 transition-all">
                  <FileIcon size={32} />
                </div>
                <div className="flex gap-1">
                  <a
                    href={`http://localhost:5000/api/files/download/${file.id}`}
                    className="p-1 hover:bg-blue-50 text-slate-400 hover:text-blue-500 rounded transition-all"
                    download
                  >
                    <Download size={16} />
                  </a>
                  <button 
                    onClick={() => handleDeleteFile(file.id)}
                    className="p-1 hover:bg-red-50 text-slate-400 hover:text-red-500 rounded transition-all"
                  >
                    <Trash size={16} />
                  </button>
                </div>
              </div>
              <div className="overflow-hidden">
                <p className="truncate font-medium text-slate-700 text-sm">{file.originalName}</p>
                <p className="text-xs text-slate-400">
                  МБ • {new Date(file.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          ))}
          {files.length === 0 && !loading && <p className="text-slate-400 text-sm italic col-span-full">Файлов пока нет</p>}
        </div>
      </div>
      
      {loading && (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      )}

      {/* Modals */}
      <Modal isOpen={isFolderModalOpen} onClose={() => setIsFolderModalOpen(false)} title="Создать папку">
        <form onSubmit={handleCreateFolder}>
          <label className="block text-sm font-medium text-slate-700 mb-2">Название папки</label>
          <input
            type="text"
            required
            autoFocus
            value={newFolderName}
            onChange={(e) => setNewFolderName(e.target.value)}
            className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all mb-6"
            placeholder="Например, Документы"
          />
          <div className="flex justify-end gap-3">
            <button 
              type="button" 
              onClick={() => setIsFolderModalOpen(false)}
              className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors font-medium"
            >
              Отмена
            </button>
            <button 
              type="submit" 
              className="px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded-lg transition-colors font-medium"
            >
              Создать
            </button>
          </div>
        </form>
      </Modal>

      <Modal isOpen={!!itemToDelete} onClose={() => setItemToDelete(null)} title="Подтверждение">
        <p className="text-slate-600 mb-6">
          Вы уверены, что хотите переместить этот {itemToDelete?.type === 'folder' ? 'альбом' : 'файл'} в корзину? Вы сможете восстановить его в течение 30 дней.
        </p>
        <div className="flex justify-end gap-3">
          <button 
            onClick={() => setItemToDelete(null)}
            className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors font-medium"
          >
            Отмена
          </button>
          <button 
            onClick={confirmDelete}
            className="px-4 py-2 bg-red-600 text-white hover:bg-red-700 rounded-lg transition-colors font-medium flex items-center gap-2"
          >
            <Trash size={16} />
            Удалить
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default Dashboard;
