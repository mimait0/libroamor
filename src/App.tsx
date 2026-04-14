import { useState, useEffect } from 'react';
import Login from './components/Login';
import BookViewer, { type BookPageData } from './components/BookViewer';
import Toolbar from './components/Toolbar';
import PageUploadModal from './components/PageUploadModal';
import SearchModal from './components/SearchModal';
import DeletePageModal from './components/DeletePageModal';
import { getPages } from './services/db';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [targetFlipPage, setTargetFlipPage] = useState<number | null>(null);

  const [pages, setPages] = useState<BookPageData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Al arrancar, comprobamos Auth y cargamos las páginas reales de Supabase
  useEffect(() => {
    const auth = localStorage.getItem('libro_auth');
    if (auth === 'true') {
      setIsAuthenticated(true);
    }
    
    // Cargar datos de red
    getPages().then(data => {
      setPages(data);
      setIsLoading(false);
    });
  }, []);

  const handlePageUpload = (newPage: BookPageData) => {
    setPages(prev => [...prev, newPage]);
    setIsUploadOpen(false);
  };

  const handlePageDelete = (titleToDelete: string) => {
    setPages(prev => prev.filter(p => p.title.toLowerCase() !== titleToDelete.toLowerCase()));
    setIsDeleteOpen(false);
  };

  const handleSearch = (type: string, value: string) => {
    let targetIdx = -1;
    const numIndexPages = Math.max(2, Math.ceil(pages.length / 8));

    if (type === 'titulo') {
      targetIdx = pages.findIndex(p => p.title.toLowerCase().includes(value.toLowerCase()));
    } else if (type === 'fecha') {
      targetIdx = pages.findIndex(p => p.date === value);
    }

    if (targetIdx !== -1) {
      // 2 as base pageNumber offset in index logic + numIndexPages + 2 per page item
      const targetPageNum = 2 + numIndexPages + targetIdx * 2 + 1; // +1 libreria offset array indice
      setTargetFlipPage(targetPageNum);
    } else if (type === 'pagina') {
       // Si es número de la hoja explícita, probamos index directo
       const num = parseInt(value, 10);
       if (!isNaN(num)) {
          setTargetFlipPage(num);
       }
    } else {
      alert('No se encontró ninguna coincidencia en el libro.');
    }
  };

  if (!isAuthenticated) {
    return <Login onLogin={() => {
      localStorage.setItem('libro_auth', 'true');
      setIsAuthenticated(true);
    }} />;
  }

  if (isLoading) {
    return (
      <div className="w-full h-screen bg-[#f8f5f0] flex flex-col items-center justify-center">
        <div className="w-16 h-1 bg-amber-600 mb-8 rounded-full animate-bounce"></div>
        <h2 className="text-xl font-serif text-amber-900 animate-pulse">Sincronizando con la Base de Datos...</h2>
      </div>
    );
  }

  return (
    <div className="w-full h-screen overflow-hidden flex flex-col relative text-gray-800">
      {/* Background container handled in index.css */}
      
      <main className="flex-1 w-full h-full relative z-10 p-4 md:p-8 flex items-center justify-center">
        <BookViewer pages={pages} targetPageNum={targetFlipPage} onPageTurned={() => setTargetFlipPage(null)} />
      </main>

      <Toolbar 
        onOpenUpload={() => setIsUploadOpen(true)} 
        onOpenSearch={() => setIsSearchOpen(true)} 
        onOpenDelete={() => setIsDeleteOpen(true)}
      />

      {isUploadOpen && <PageUploadModal onClose={() => setIsUploadOpen(false)} onUpload={handlePageUpload} />}
      {isSearchOpen && <SearchModal onClose={() => setIsSearchOpen(false)} onSearch={handleSearch} />}
      {isDeleteOpen && <DeletePageModal onClose={() => setIsDeleteOpen(false)} onDelete={handlePageDelete} />}
    </div>
  );
}

export default App;
