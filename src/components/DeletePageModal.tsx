import { useState } from 'react';
import { X, Trash2, Loader2 } from 'lucide-react';
import { deletePageByTitle } from '../services/db';

export default function DeletePageModal({ onClose, onDelete }: { onClose: () => void, onDelete: (title: string) => void }) {
  const [searchValue, setSearchValue] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchValue) return;
    
    setIsDeleting(true);
    const success = await deletePageByTitle(searchValue);
    if (success) {
      onDelete(searchValue);
    } else {
      alert("No se ha encontrado ninguna página con ese título o hubo un error al borrar en Supabase.");
      setIsDeleting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-start justify-center pt-24 p-4">
      <div className="bg-white text-gray-800 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 relative">
        
        {isDeleting && (
           <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center">
             <Loader2 className="w-10 h-10 text-red-600 animate-spin mb-4" />
             <p className="text-red-900 font-semibold">Borrando para siempre...</p>
           </div>
        )}

        <div className="bg-red-50 px-6 py-4 border-b border-red-100 flex justify-between items-center">
          <h2 className="text-xl font-serif font-semibold text-red-900 flex items-center gap-2">
            <Trash2 className="w-5 h-5" /> Eliminar Página
          </h2>
          <button onClick={!isDeleting ? onClose : undefined} className="p-2 hover:bg-black/5 rounded-full transition-colors text-gray-500 disabled:opacity-50">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleDelete} className="p-6 flex flex-col gap-6">
          <p className="text-sm text-gray-600">Introduce el nombre **exacto** del título de la página que quieres borrar del libro.</p>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-semibold text-gray-700">Título de la Página a borrar</label>
            <input 
              type="text" 
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Ej: Viaje a París verano 2024"
              className="w-full p-4 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 text-lg"
              autoFocus
            />
          </div>

          <div className="mt-2 flex gap-3">
            <button type="button" onClick={onClose} className="flex-1 p-4 font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors">
              Cancelar
            </button>
            <button type="submit" disabled={!searchValue} className="flex-1 p-4 font-medium text-white bg-red-600 hover:bg-red-500 disabled:opacity-50 disabled:hover:bg-red-600 shadow-lg shadow-red-500/30 rounded-xl transition-all">
              Eliminar
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
