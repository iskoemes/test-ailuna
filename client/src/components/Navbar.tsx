import React, { useState, useEffect, useRef } from 'react';
import { Search, Bell, Folder as FolderIcon, File as FileIcon } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import api from '../services/api';

const Navbar = () => {
  const user = useAuthStore((state) => state.user);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<{ folders: any[]; files: any[] }>({ folders: [], files: [] });
  const [isSearching, setIsSearching] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleSearch = async () => {
      if (!query.trim()) {
        setResults({ folders: [], files: [] });
        setIsSearching(false);
        return;
      }
      setIsSearching(true);
      try {
        const res = await api.get(`/search?q=${encodeURIComponent(query)}`);
        setResults(res.data);
      } catch (err) {
        console.error('Search failed', err);
      }
    };

    const debounceId = setTimeout(handleSearch, 300);
    return () => clearTimeout(debounceId);
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearching(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10 w-full">
      <div className="flex-1 max-w-2xl relative" ref={searchRef}>
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={18} />
          <input
            type="text"
            placeholder="Поиск файлов, папок..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsSearching(true);
            }}
            onFocus={() => query.trim() && setIsSearching(true)}
            className="w-full bg-slate-100 border-none rounded-xl py-2 pl-10 pr-4 focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all outline-none"
          />
        </div>

        {/* Search Results Dropdown */}
        {isSearching && (results.folders.length > 0 || results.files.length > 0) && (
          <div className="absolute top-full mt-2 w-full bg-white rounded-xl shadow-xl border border-slate-100 max-h-96 overflow-y-auto py-2 z-50">
            {results.folders.length > 0 && (
              <div className="px-4 py-2">
                <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Папки</h3>
                {results.folders.map(folder => (
                  <Link 
                    key={folder.id} 
                    to={`/folder/${folder.id}`}
                    onClick={() => setIsSearching(false)}
                    className="flex items-center gap-3 p-2 hover:bg-slate-50 rounded-lg transition-colors"
                  >
                    <FolderIcon className="text-blue-500 flex-shrink-0" size={18} />
                    <span className="text-sm font-medium text-slate-700 truncate">{folder.name}</span>
                  </Link>
                ))}
              </div>
            )}
            
            {results.files.length > 0 && (
              <div className="px-4 py-2 border-t border-slate-50">
                <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Файлы</h3>
                {results.files.map(file => (
                  <a
                    key={file.id}
                    href={`http://localhost:5000/api/files/download/${file.id}`}
                    onClick={() => setIsSearching(false)}
                    className="flex items-center gap-3 p-2 hover:bg-slate-50 rounded-lg transition-colors"
                    download
                  >
                    <FileIcon className="text-slate-400 flex-shrink-0" size={18} />
                    <span className="text-sm font-medium text-slate-700 truncate">{file.originalName}</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="flex items-center gap-4 ml-4">
        <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-all">
          <Bell size={20} />
        </button>
        <div className="h-8 w-px bg-slate-200 mx-1"></div>
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-slate-800">{user?.name}</p>
            <p className="text-xs text-slate-500 capitalize">{user?.role === 'USER' ? 'Пользователь' : user?.role?.toLowerCase()}</p>
          </div>
          <Link 
            to="/settings"
            className="h-10 w-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center hover:bg-blue-200 transition-all font-bold cursor-pointer"
          >
            {user?.name?.[0]?.toUpperCase()}
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
