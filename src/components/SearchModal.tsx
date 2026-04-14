import { useState } from 'react';
import { X, Search as SearchIcon } from 'lucide-react';

export default function SearchModal({ onClose, onSearch }: { onClose: () => void, onSearch: (type: string, value: string) => void }) {
  const [searchType, setSearchType] = useState('titulo'); /* titulo, fecha, pagina */
  const [searchValue, setSearchValue] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchValue) return;
    onSearch(searchType, searchValue);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-start justify-center pt-24 p-4">
      <div className="bg-white text-gray-800 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-10 duration-200">
        
        <div className="bg-[#f8f5f0] px-6 py-4 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-xl font-serif font-semibold text-amber-900 flex items-center gap-2">
            <SearchIcon className="w-5 h-5" /> Buscar en el libro
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-black/5 rounded-full transition-colors text-gray-500">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSearch} className="p-6 flex flex-col gap-6">
          
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-700">¿Cómo quieres buscar?</label>
            <div className="grid grid-cols-3 gap-2">
              {['titulo', 'fecha', 'pagina'].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => { setSearchType(type); setSearchValue(''); }}
                  className={`p-3 text-sm font-medium rounded-lg capitalize transition-all border ${
                    searchType === type 
                      ? 'bg-amber-50 border-amber-500 text-amber-700 shadow-sm' 
                      : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  Por {type}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-semibold text-gray-700 capitalize">Introduce {searchType}</label>
            {searchType === 'titulo' && (
              <input 
                type="text" 
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="Busca el título de una página..."
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 text-lg"
                autoFocus
              />
            )}
            {searchType === 'fecha' && (
              <input 
                type="date" 
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 text-lg"
              />
            )}
            {searchType === 'pagina' && (
              <input 
                type="number" 
                min="1"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="Número de página..."
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 text-lg"
              />
            )}
          </div>

          <button type="submit" disabled={!searchValue} className="w-full mt-2 p-4 font-medium text-white bg-amber-600 hover:bg-amber-500 disabled:opacity-50 disabled:hover:bg-amber-600 shadow-lg shadow-amber-500/30 rounded-xl transition-all">
            Ir a la página
          </button>
        </form>

      </div>
    </div>
  );
}
