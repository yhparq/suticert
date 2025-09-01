import { useState, useRef, useEffect } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import { FaSearchPlus, FaSearchMinus } from 'react-icons/fa';

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.js`;

const FONT_FAMILY_MAP = {
  'Helvetica': 'Helvetica, Arial, sans-serif',
  'Times-Roman': '"Times New Roman", Times, serif',
  'Courier': '"Courier New", Courier, monospace',
};

const InteractivePreviewer = ({ 
  file, 
  coordinates, 
  onCoordinatesChange, 
  previewText, 
  fontSize, 
  fontFamily, 
  textColor,
  isBold,
  isItalic,
  isUnderline,
  textCase,
  customFontName
}) => {
  const [pageDimensions, setPageDimensions] = useState({ width: 0, height: 0 });
  const [containerDimensions, setContainerDimensions] = useState({ width: 0, height: 0 });
  const [scale, setScale] = useState(1.0);
  const containerRef = useRef(null);

  // Ajustar la escala inicial para que la página quepa en el contenedor
  useEffect(() => {
    if (pageDimensions.width > 0 && containerRef.current) {
      const initialScale = containerRef.current.clientWidth / pageDimensions.width;
      setScale(initialScale);
      setContainerDimensions({ width: containerRef.current.clientWidth, height: containerRef.current.clientHeight });
    }
  }, [pageDimensions]);

  const handlePreviewClick = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / scale;
    const y = (event.clientY - rect.top) / scale;
    onCoordinatesChange({ x: Math.round(x), y: Math.round(pageDimensions.height - y) });
  };

  const onPageLoadSuccess = (page) => {
    setPageDimensions({ width: page.width, height: page.height });
  };

  const onImageLoad = (event) => {
    setPageDimensions({ width: event.target.naturalWidth, height: event.target.naturalHeight });
  };

  const renderFile = () => {
    if (!file) return null;
    const fileUrl = (typeof file === 'string') ? file : URL.createObjectURL(file);
    if (file.type?.startsWith('image/') || file.endsWith('.png') || file.endsWith('.jpg')) {
      return <img src={fileUrl} onLoad={onImageLoad} style={{ width: pageDimensions.width * scale, height: pageDimensions.height * scale }} alt="Preview"/>;
    }
    if (file.type === 'application/pdf' || file.endsWith('.pdf')) {
      return <Document file={fileUrl}><Page pageNumber={1} onLoadSuccess={onPageLoadSuccess} scale={scale} /></Document>;
    }
    return null;
  };

  const textStyle = {
    position: 'absolute',
    left: `${coordinates?.x * scale}px`,
    top: `${(pageDimensions.height - coordinates?.y) * scale}px`,
    transform: 'translate(-50%, -50%)',
    fontSize: `${fontSize * scale}px`,
    fontFamily: customFontName || FONT_FAMILY_MAP[fontFamily],
    color: textColor,
    fontWeight: isBold ? 'bold' : 'normal',
    fontStyle: isItalic ? 'italic' : 'normal',
    textDecoration: isUnderline ? 'underline' : 'none',
    textTransform: textCase === 'normal' ? 'none' : textCase,
    whiteSpace: 'nowrap',
    pointerEvents: 'none',
  };

  return (
    <div className="w-full h-full flex flex-col">
      {/* Barra de Herramientas del Visor */}
      <div className="flex justify-center items-center space-x-4 mb-2 bg-gray-100 p-2 rounded-lg">
        <button onClick={() => setScale(s => Math.max(0.2, s - 0.1))} className="p-2 rounded-full hover:bg-gray-200"><FaSearchMinus /></button>
        <span className="text-sm font-semibold w-16 text-center">{(scale * 100).toFixed(0)}%</span>
        <button onClick={() => setScale(s => Math.min(3, s + 0.1))} className="p-2 rounded-full hover:bg-gray-200"><FaSearchPlus /></button>
      </div>
      {/* Contenedor del Visor */}
      <div ref={containerRef} className="flex-grow relative bg-gray-200 rounded-lg flex items-center justify-center border overflow-hidden">
        <div className={`relative ${file ? 'cursor-crosshair' : ''}`} onClick={file ? handlePreviewClick : undefined}>
          {renderFile()}
          {coordinates && (
            <>
              {/* Marcador de Coordenadas */}
              <div 
                className="absolute w-4 h-4 bg-red-500 rounded-full border-2 border-white shadow-lg pointer-events-none"
                style={{ 
                  left: `${coordinates.x * scale}px`, 
                  top: `${(pageDimensions.height - coordinates.y) * scale}px`,
                  transform: 'translate(-50%, -50%)' 
                }}
              />
              {/* Previsualización de Texto */}
              {previewText && (
                <div style={textStyle}>
                  {previewText}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default InteractivePreviewer;