import React, { useEffect, useState } from 'react';
import { Folder as FolderIcon, File as FileIcon, Trash, RefreshCcw } from 'lucide-react';
import api from '../services/api';
import Modal from '../components/Modal';

interface TrashItems {
  folders: any[];
  files: any[];
}

const TrashPage = () => {
  const [items, setItems] = useState<TrashItems>({ folders: [], files: [] });
  const [loading, setLoading] = useState(true);
  const [itemToDelete, setItemToDelete] = useState<{ id: string; type: 'file' | 'folder' } | null>(null);

  useEffect(() => {
    fetchTrash();
  }, []);

  const fetchTrash = async () => {
    setLoading(true);
    try {
      const res = await api.get('/trash');
      setItems(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRestore = async (id: string, type: 'folder' | 'file') => {
    try {
      await api.post(`/trash/restore/${id}?type=${type}`);
      fetchTrash();
    } catch (err) {
      alert('Не удалось восстановить');
    }
  };

  const handlePermanentDelete = (id: string, type: 'folder' | 'file') => {
    setItemToDelete({ id, type });
  };

  const confirmPermanentDelete = async () => {
    if (!itemToDelete) return;
    try {
      await api.delete(`/trash/permanent/${itemToDelete.id}?type=${itemToDelete.type}`);
      setItemToDelete(null);
      fetchTrash();
    } catch (err) {
      alert('Ошибка при удалении');
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Корзина</h1>
        <p className="text-slate-500 text-sm">Объекты в корзине удаляются через 30 дней</p>
      </div>

      <div className="space-y-6">
        <div>
          <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Папки</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {items.folders.map((folder) => (
              <div key={folder.id} className="card group flex items-center justify-between">
                <div className="flex items-center gap-3 overflow-hidden opacity-60">
                  <FolderIcon className="text-slate-400" size={24} />
                  <span className="truncate font-medium text-slate-700">{folder.name}</span>
                </div>
                <div className="flex gap-1">
                  <button onClick={() => handleRestore(folder.id, 'folder')} className="p-1 hover:bg-green-50 text-slate-400 hover:text-green-500 rounded">
                    <RefreshCcw size={16} />
                  </button>
                  <button onClick={() => handlePermanentDelete(folder.id, 'folder')} className="p-1 hover:bg-red-50 text-slate-400 hover:text-red-500 rounded">
                    <Trash size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Файлы</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {items.files.map((file) => (
              <div key={file.id} className="card group space-y-3">
                <div className="flex items-start justify-between opacity-60">
                  <FileIcon className="text-slate-400" size={32} />
                  <div className="flex gap-1">
                    <button onClick={() => handleRestore(file.id, 'file')} className="p-1 hover:bg-green-50 text-slate-400 hover:text-green-500 rounded">
                      <RefreshCcw size={16} />
                    </button>
                    <button onClick={() => handlePermanentDelete(file.id, 'file')} className="p-1 hover:bg-red-50 text-slate-400 hover:text-red-500 rounded">
                      <Trash size={16} />
                    </button>
                  </div>
                </div>
                <p className="truncate font-medium text-slate-700 text-sm opacity-60">{file.originalName}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Modal isOpen={!!itemToDelete} onClose={() => setItemToDelete(null)} title="Безвозвратное удаление">
        <p className="text-slate-600 mb-6">
          Вы уверены, что хотите удалить этот {itemToDelete?.type === 'folder' ? 'альбом' : 'файл'} навсегда? Это действие отменить нельзя.
        </p>
        <div className="flex justify-end gap-3">
          <button 
            onClick={() => setItemToDelete(null)}
            className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors font-medium"
          >
            Отмена
          </button>
          <button 
            onClick={confirmPermanentDelete}
            className="px-4 py-2 bg-red-600 text-white hover:bg-red-700 rounded-lg transition-colors font-medium flex items-center gap-2"
          >
            <Trash size={16} />
            Удалить навсегда
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default TrashPage;
