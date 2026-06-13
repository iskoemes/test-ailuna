import React, { useEffect, useState } from 'react';
import { File as FileIcon, Download, Clock } from 'lucide-react';
import api from '../services/api';

const RecentPage = () => {
  const [files, setFiles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRecent();
  }, []);

  const fetchRecent = async () => {
    setLoading(true);
    try {
      const res = await api.get('/recent');
      setFiles(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3">
        <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
          <Clock size={24} />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Недавние файлы</h1>
          <p className="text-slate-500 text-sm">Быстрый доступ к вашей последней активности</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {files.map((file) => (
          <div key={file.id} className="card group space-y-3">
            <div className="flex items-start justify-between">
              <div className="p-3 bg-slate-50 rounded-lg text-blue-500 group-hover:bg-blue-50 transition-all">
                <FileIcon size={32} />
              </div>
              <a
                href={`http://localhost:5000/api/files/download/${file.id}`}
                className="p-1 hover:bg-blue-50 text-slate-400 hover:text-blue-500 rounded transition-all"
                download
              >
                <Download size={16} />
              </a>
            </div>
            <div className="overflow-hidden">
              <p className="truncate font-medium text-slate-700 text-sm">{file.originalName}</p>
              <p className="text-xs text-slate-400">
                Загружено {new Date(file.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>
        ))}
        {files.length === 0 && !loading && <p className="text-slate-400 text-sm italic">Активности пока нет</p>}
      </div>
    </div>
  );
};

export default RecentPage;
