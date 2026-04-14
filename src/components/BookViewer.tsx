import React, { useState, useEffect } from 'react';
import HTMLFlipBook from 'react-pageflip';
import { ChevronLeft, ChevronRight, Heart } from 'lucide-react';

const Page = React.forwardRef<HTMLDivElement, { children: React.ReactNode, number?: number, isCover?: boolean, isBackCover?: boolean, leftPage?: boolean }>((props, ref) => {
  return (
    <div className={`page bg-[#fdfaf6] relative overflow-hidden ${props.isCover ? 'cover-shadow rounded-r-xl' : ''} ${props.isBackCover ? 'cover-shadow rounded-l-xl' : ''}`} ref={ref}>
      <div className={`w-full h-full flex flex-col relative z-20 ${props.leftPage ? 'border-r border-black/10' : 'border-l border-black/10'}`}>
        
        {/* Book Spine Overlay Effect (Sombreado interior de la hoja) */}
        {!props.isCover && !props.isBackCover && (
          <div className={`absolute top-0 bottom-0 w-12 pointer-events-none z-10 ${props.leftPage ? 'right-0 bg-gradient-to-l from-black/20 to-transparent' : 'left-0 bg-gradient-to-r from-black/20 to-transparent'}`} />
        )}

        {props.children}
        
        {props.number && (
          <div className={`absolute top-4 ${props.leftPage ? 'left-4' : 'right-4'} text-gray-400 font-serif text-lg`}>
            {props.number}
          </div>
        )}
      </div>
    </div>
  );
});

export interface BookPageData {
  id: string;
  title: string;
  description?: string;
  date: string;
  imageUrl: string;
}

interface BookViewerProps {
  pages: BookPageData[];
  targetPageNum?: number | null;
  onPageTurned?: () => void;
}

export default function BookViewer({ pages, targetPageNum, onPageTurned }: BookViewerProps) {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const bookRef = React.useRef<any>(null);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (targetPageNum !== null && targetPageNum !== undefined && bookRef.current && bookRef.current.pageFlip()) {
      bookRef.current.pageFlip().turnToPage(targetPageNum);
      if (onPageTurned) onPageTurned();
    }
  }, [targetPageNum, onPageTurned]);

  const isMobile = windowWidth < 768;
  const bookWidth = isMobile ? windowWidth : Math.min(windowWidth / 2 - 40, 480);
  const bookHeight = isMobile ? windowWidth * 1.4 : bookWidth * 1.4;

  const FlipBook = HTMLFlipBook as any;

  const handleTurnToPage = (pageNum: number) => {
    if (bookRef.current && bookRef.current.pageFlip()) {
      bookRef.current.pageFlip().turnToPage(pageNum);
    }
  };

  const handleNextPage = () => {
    if (bookRef.current && bookRef.current.pageFlip()) {
      bookRef.current.pageFlip().flipNext();
    }
  };

  const handlePrevPage = () => {
    if (bookRef.current && bookRef.current.pageFlip()) {
      bookRef.current.pageFlip().flipPrev();
    }
  };

  // Render index pages
  const indexElements: React.ReactNode[] = [];
  const itemsPerPage = 8;
  const numIndexPages = Math.max(2, Math.ceil(pages.length / itemsPerPage)); // Minimo 2 paginas de indice (izq y der)

  let globalPageNumber = 2; // Despues de portada(0), blanco(0), dedicatoria(1)

  for (let i = 0; i < numIndexPages; i++) {
    const startIndex = i * itemsPerPage;
    const pageItems = pages.slice(startIndex, startIndex + itemsPerPage);
    const isLeft = i % 2 === 0;

    indexElements.push(
      <Page key={`index-${i}`} number={globalPageNumber} leftPage={isLeft}>
        <div className="w-full h-full flex flex-col p-8 pt-16 bg-[#fdfaf6]">
           {i === 0 && <h2 className="text-3xl font-serif border-b pb-2 mb-6 uppercase tracking-widest text-black/80">Índice</h2>}
           <ul className="flex flex-col gap-6 font-serif text-lg text-black/70 mt-4">
              {pageItems.map((item, idx) => {
                const targetPageNum = globalPageNumber + (numIndexPages - i) + (startIndex + idx)*2;
                return (
                  <li 
                    key={item.id} 
                    onClick={() => handleTurnToPage(targetPageNum + 1)} // Sumar offset de libreria
                    className="flex justify-between border-b border-dotted border-black/20 pb-1 cursor-pointer hover:text-amber-600 hover:border-amber-500 transition-colors"
                  >
                    <span className="truncate max-w-[80%]">{startIndex + idx + 1}. {item.title}</span> 
                    <span>{targetPageNum}</span>
                  </li>
                );
              })}
           </ul>
        </div>
      </Page>
    );
    globalPageNumber++;
  }

  let nextIsLeft = globalPageNumber % 2 !== 0;

  const contentElements: React.ReactNode[] = [];
  pages.forEach((page) => {
    // Left Page (Foto)
    contentElements.push(
      <Page key={`photo-${page.id}`} number={globalPageNumber} leftPage={nextIsLeft}>
         <div className="w-full h-full flex flex-col items-center justify-center bg-white p-6">
            <div className="w-full h-full border border-gray-200 shadow-sm flex items-center justify-center bg-gray-100 overflow-hidden rounded">
               <img src={page.imageUrl} alt={page.title} className="object-cover w-full h-full" />
            </div>
         </div>
      </Page>
    );
    globalPageNumber++;
    nextIsLeft = !nextIsLeft;

    // Right Page (Info)
    contentElements.push(
      <Page key={`info-${page.id}`} number={globalPageNumber} leftPage={nextIsLeft}>
         <div className="w-full h-full flex flex-col items-center justify-center bg-[#fdfaf6] p-8">
            <div className="text-center max-w-[80%]">
               <h3 className="font-serif text-2xl border-b border-amber-600/30 pb-4 mb-4">{page.title}</h3>
               {page.description && (
                  <p className="font-serif text-gray-600 italic mb-6 leading-relaxed">
                     "{page.description}"
                  </p>
               )}
               <p className="text-sm text-gray-400 uppercase tracking-widest bg-gray-100/50 px-4 py-2 inline-block rounded-full">{page.date}</p>
            </div>
         </div>
      </Page>
    );
    globalPageNumber++;
    nextIsLeft = !nextIsLeft;
  });

  const bookKey = `book-${pages.length}`;

  const prePages = [
    <Page key="cover" isCover={true} leftPage={false}>
      <div className="flex flex-col items-center justify-center h-full w-full bg-[#1a1a1a] text-amber-500 p-8 text-center">
        <h1 className="text-4xl md:text-5xl font-serif mb-8 border-b border-amber-600 pb-4">NUESTRA<br/>HISTORIA DE AMOR</h1>
        <div className="w-16 h-1 bg-amber-600 mb-8 rounded-full"></div>
        <div className="animate-pulse">
           <Heart className="w-8 h-8 text-[#8B4513] fill-[#8B4513] shadow-xl" />
        </div>
      </div>
    </Page>,
    <Page key="blank-cover-inside" leftPage={true}>
        <div className="inner-page w-full h-full bg-[#fdfaf6]"></div>
    </Page>,
    <Page key="dedicatoria" number={1} leftPage={false}>
        <div className="inner-page w-full h-full flex items-center justify-center p-8 bg-[#fdfaf6]">
          <p className="font-serif italic text-gray-500 text-xl text-center leading-relaxed"> 
              "Desde el primer momento nos amamos y siempre estaremos el uno para el otro. Y que sirva este libro para guardar todo y cada uno de nuestros recuerdos juntos."
          </p>
        </div>
    </Page>,
    ...indexElements,
    ...contentElements
  ];

  if (prePages.length % 2 === 0) {
    prePages.push(
      <Page key="filler-blank" leftPage={true}>
        <div className="inner-page w-full h-full bg-[#fdfaf6]"></div>
      </Page>
    );
  }

  const allBookPages = [
    ...prePages,
    <Page key="back-cover" isBackCover={true} leftPage={true}>
      <div className="flex flex-col items-center justify-center h-full w-full bg-[#1a1a1a] rounded-l-lg border-r border-[#333]">
        <div className="w-8 h-8 border border-white/10 rotate-45 opacity-50"></div>
      </div>
    </Page>
  ];

  return (
    <div className="flex justify-center items-center h-full w-full relative drop-shadow-2xl group">
      
      {/* Botones Flotantes Externos */}
      <div className="absolute z-[100] bottom-[15%] w-full max-w-[1200px] flex justify-between px-4 md:px-0 pointer-events-none">
        <button 
          onClick={handlePrevPage} 
          className="pointer-events-auto bg-amber-600/90 hover:bg-amber-500 text-white p-4 md:p-5 rounded-full shadow-2xl backdrop-blur-sm -translate-x-2 md:-translate-x-12 transition-all hover:scale-110 active:scale-95"
        >
          <ChevronLeft className="w-8 h-8" />
        </button>
        <button 
          onClick={handleNextPage} 
          className="pointer-events-auto bg-amber-600/90 hover:bg-amber-500 text-white p-4 md:p-5 rounded-full shadow-2xl backdrop-blur-sm translate-x-2 md:translate-x-12 transition-all hover:scale-110 active:scale-95"
        >
          <ChevronRight className="w-8 h-8" />
        </button>
      </div>

      <div className="relative flex justify-center items-center w-full max-w-5xl">
        {!isMobile && (
          <div className="absolute top-2 bottom-2 left-1/2 -translate-x-1/2 w-8 book-spine z-0 rounded-md" />
        )}

        <FlipBook
          key={bookKey}
          ref={bookRef}
          width={bookWidth}
          height={bookHeight}
          size="stretch"
          minWidth={300}
          maxWidth={800}
          minHeight={400}
          maxHeight={1200}
          maxShadowOpacity={0.7}
          showCover={true}
          disableFlipByClick={true} // Obliga a usar botones o arrastrar
          useMouseEvents={false} // true para mantener animacion de arrastre, pero para evitar conflictos de click pondremos disableFlipByClick
          className="z-10 relative"
          style={{ margin: '0 auto' }}
        >
          {allBookPages}
        </FlipBook>
      </div>
    </div>
  );
}
