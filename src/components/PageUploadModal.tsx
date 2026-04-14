import { useState } from 'react';
import { X, UploadCloud, Loader2 } from 'lucide-react';
import { format } from 'date-fns';
import { uploadNewPage } from '../services/db';

export default function PageUploadModal({ onClose, onUpload }: { onClose: () => void, onUpload: (data: any) => void }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleProcessSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !file) {
      alert("Por favor, sube un archivo y ponle un título.");
      return;
    }
    
    setIsUploading(true);
    try {
      const newPage = await uploadNewPage(file, { title, description, date });
      if (newPage) {
        onUpload(newPage);
      }
    } catch (error) {
       alert("Hubo un problema guardando tu recuerdo. Asegúrate de configurar Supabase primero.");
       console.error(error);
    } finally {
       setIsUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
      <div className="bg-white text-gray-800 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200 mt-10">
        
        <div className="bg-[#f8f5f0] px-6 py-4 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-xl font-serif font-semibold text-amber-900">Añadir nueva página</h2>
          <button onClick={!isUploading ? onClose : undefined} className="p-2 hover:bg-black/5 rounded-full transition-colors text-gray-500 disabled:opacity-50">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleProcessSubmit} className="p-6 flex flex-col gap-4 max-h-[80vh] overflow-y-auto relative">
          
          {isUploading && (
             <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center">
               <Loader2 className="w-12 h-12 text-amber-600 animate-spin mb-4" />
               <p className="text-amber-900 font-serif font-semibold text-lg">Inmortalizando recuerdo...</p>
               <p className="text-xs text-gray-500 mt-2 uppercase tracking-widest">Nube privada de Supabase</p>
             </div>
          )}
          <div className="border-2 border-dashed border-amber-600/30 bg-amber-50 rounded-xl p-6 flex flex-col items-center justify-center text-center hover:bg-amber-100/50 transition-colors relative">
            <input 
              type="file" 
              accept="image/*,application/pdf" 
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
              onChange={(e) => {
                if (e.target.files && e.target.files[0]) {
                  setFile(e.target.files[0]);
                }
              }}
            />
            <div className="bg-white p-3 rounded-full shadow-sm mb-3">
              <UploadCloud className="w-8 h-8 text-amber-600" />
            </div>
            {file ? (
              <p className="text-amber-800 font-medium">{file.name}</p>
            ) : (
              <>
                <p className="text-amber-800 font-medium">Pulsa o arrastra un archivo aquí</p>
                <p className="text-sm text-amber-600/60 mt-1">Soporta Fotos (JPG, PNG) o PDFs</p>
              </>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-semibold text-gray-700">Título para el índice</label>
            <input 
              type="text" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ej: Viaje a París verano 2024"
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
              required
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-semibold text-gray-700">Pequeña descripción (Opcional)</label>
            <textarea 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Escribe algo bonito para acompañar a la foto..."
              rows={2}
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 resize-none"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-semibold text-gray-700">Fecha del recuerdo</label>
            <input 
              type="date" 
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
              required
            />
          </div>

          <div className="mt-2 flex gap-3">
            <button type="button" onClick={onClose} className="flex-1 p-3 font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
              Cancelar
            </button>
            <button type="submit" className="flex-1 p-3 font-medium text-white bg-amber-600 hover:bg-amber-500 shadow-lg shadow-amber-500/30 rounded-lg transition-colors">
              Guardar Página
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
