import { Plus, Search, Trash2 } from 'lucide-react';

interface ToolbarProps {
  onOpenUpload: () => void;
  onOpenSearch: () => void;
  onOpenDelete: () => void;
}

export default function Toolbar({ onOpenUpload, onOpenSearch, onOpenDelete }: ToolbarProps) {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <div className="bg-white/10 backdrop-blur-md border border-white/20 px-8 py-3 rounded-full flex gap-8 items-center shadow-2xl">
        
        <button onClick={onOpenDelete} className="flex flex-col items-center gap-1 text-white/50 hover:text-red-400 hover:scale-110 transition-all p-2 group cursor-pointer">
           <div className="p-2 rounded-full bg-white/5 group-hover:bg-red-400/20 transition-colors">
             <Trash2 className="w-5 h-5 stroke-2" />
           </div>
           <span className="text-[9px] font-medium tracking-wider drop-shadow-md">ELIMINAR</span>
        </button>

        <div className="w-px h-8 bg-white/20"></div>

        <button onClick={onOpenUpload} className="flex flex-col items-center gap-1 text-white/80 hover:text-white hover:scale-110 transition-all group cursor-pointer">
          <div className="bg-amber-600 p-3 rounded-full group-hover:bg-amber-500 shadow-lg transition-colors">
            <Plus className="w-6 h-6 stroke-2" />
          </div>
          <span className="text-[10px] font-medium tracking-wider mt-1 drop-shadow-md">AÑADIR PÁGINA</span>
        </button>

        <div className="w-px h-8 bg-white/20"></div>

        <button onClick={onOpenSearch} className="flex flex-col items-center gap-1 text-white/80 hover:text-white hover:scale-110 transition-all p-2 group cursor-pointer">
           <div className="p-2 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors">
             <Search className="w-5 h-5 stroke-2" />
           </div>
           <span className="text-[9px] font-medium tracking-wider drop-shadow-md">BUSCAR</span>
        </button>
        
      </div>
    </div>
  );
}
