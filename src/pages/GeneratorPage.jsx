import { useState, useEffect } from 'react';
import { FiUploadCloud, FiFileText, FiUser } from 'react-icons/fi';
import InteractivePreviewer from '../components/InteractivePreviewer';
import GeneratorToolbar from '../components/GeneratorToolbar';
import Papa from 'papaparse';
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';

const API_URL = 'http://localhost:4000';

const GeneratorPage = ({ activeTemplate }) => {
  const [csvFile, setCsvFile] = useState(null);
  const [manualName, setManualName] = useState('');
  const [generationMode, setGenerationMode] = useState('manual');
  const [processing, setProcessing] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  
  const [coordinates, setCoordinates] = useState(null);
  const [fontSize, setFontSize] = useState(50);
  const [fontFamily, setFontFamily] = useState('Helvetica');
  const [textColor, setTextColor] = useState('#000000');

  useEffect(() => {
    if (activeTemplate) {
      setCoordinates({ x: activeTemplate.coord_x, y: activeTemplate.coord_y });
    }
  }, [activeTemplate]);

  const handleGenerate = async () => {
    if (!activeTemplate || !coordinates) {
      alert("Por favor, selecciona una plantilla y define las coordenadas.");
      return;
    }

    setProcessing(true);
    setStatusMessage('Iniciando proceso...');

    try {
      const templateResponse = await fetch(`${API_URL}${activeTemplate.file_path}`);
      const templateBytes = await templateResponse.arrayBuffer();
      const color = rgb(
        parseInt(textColor.slice(1, 3), 16) / 255,
        parseInt(textColor.slice(3, 5), 16) / 255,
        parseInt(textColor.slice(5, 7), 16) / 255
      );

      let names = [];
      if (generationMode === 'manual' && manualName) {
        names.push(manualName);
      } else if (generationMode === 'csv' && csvFile) {
        names = await new Promise((resolve) => {
          Papa.parse(csvFile, { header: true, skipEmptyLines: true, complete: (results) => {
            const firstColumn = results.meta.fields[0];
            resolve(results.data.map(row => row[firstColumn]));
          }});
        });
      } else {
        throw new Error("No se proporcionó un nombre o un archivo CSV.");
      }

      const zip = new JSZip();
      for (let i = 0; i < names.length; i++) {
        const name = names[i];
        setStatusMessage(`Procesando ${i + 1}/${names.length}: ${name}`);
        
        let pdfDoc;
        if (activeTemplate.file_type.startsWith('image/')) {
          pdfDoc = await PDFDocument.create();
          const image = activeTemplate.file_type === 'image/png' ? await pdfDoc.embedPng(templateBytes) : await pdfDoc.embedJpg(templateBytes);
          const page = pdfDoc.addPage([image.width, image.height]);
          page.drawImage(image, { x: 0, y: 0, width: image.width, height: image.height });
        } else {
          pdfDoc = await PDFDocument.load(templateBytes);
        }

        const font = await pdfDoc.embedFont(StandardFonts[fontFamily] || StandardFonts.Helvetica);
        const pages = pdfDoc.getPages();
        
        // --- ¡AQUÍ ESTÁ LA CORRECCIÓN! ---
        // 1. Medir el texto
        const textWidth = font.widthOfTextAtSize(name, fontSize);
        const textHeight = font.heightAtSize(fontSize);

        // 2. Ajustar las coordenadas para centrar el texto
        const centeredX = coordinates.x - (textWidth / 2);
        const centeredY = coordinates.y - (textHeight / 2);

        // 3. Dibujar con las coordenadas ajustadas
        pages[0].drawText(name, { x: centeredX, y: centeredY, font, size: fontSize, color });
        
        const pdfBytes = await pdfDoc.save();

        if (names.length === 1) {
          saveAs(new Blob([pdfBytes], { type: 'application/pdf' }), `${name.replace(/ /g, '_')}_certificado.pdf`);
          break;
        }
        zip.file(`${name.replace(/ /g, '_')}.pdf`, pdfBytes);
      }

      if (names.length > 1) {
        setStatusMessage('Comprimiendo archivos...');
        const zipBlob = await zip.generateAsync({ type: 'blob' });
        saveAs(zipBlob, 'certificados.zip');
      }
      
      setStatusMessage('¡Proceso completado!');
    } catch (error) {
      console.error("Error durante la generación:", error);
      alert(`Ocurrió un error: ${error.message}`);
      setStatusMessage('Error en la generación.');
    } finally {
      setTimeout(() => {
        setProcessing(false);
        setStatusMessage('');
      }, 3000);
    }
  };

  const isGenerateDisabled = !activeTemplate || !coordinates || (generationMode === 'csv' && !csvFile) || (generationMode === 'manual' && !manualName) || processing;

  return (
    // ... El JSX de la página no cambia
    <div className="bg-gray-50 min-h-full p-8 sm:p-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-left mb-8">
          <h1 className="text-4xl font-bold text-gray-800">Generador de Certificados</h1>
          <p className="mt-2 text-lg text-gray-600">Configura tu plantilla, sube tu lista de nombres y genera los certificados.</p>
        </div>
        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-2xl font-semibold text-gray-700 mb-4">1. Plantilla Activa</h2>
            {activeTemplate ? <div className="text-center"><FiFileText className="mx-auto text-5xl text-blue-500" /><p className="mt-2 font-semibold truncate">{activeTemplate.name}</p></div> : <div className="text-center text-gray-500"><p>Ve a "Plantillas" para seleccionar una.</p></div>}
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md col-span-2">
            <h2 className="text-2xl font-semibold text-gray-700 mb-4">2. Modo de Generación</h2>
            <div className="flex rounded-lg bg-gray-200 p-1">
              <button onClick={() => setGenerationMode('manual')} className={`w-full p-2 rounded-md font-semibold transition-colors ${generationMode === 'manual' ? 'bg-white shadow' : 'text-gray-600'}`}>Generación Manual</button>
              <button onClick={() => setGenerationMode('csv')} className={`w-full p-2 rounded-md font-semibold transition-colors ${generationMode === 'csv' ? 'bg-white shadow' : 'text-gray-600'}`}>Generación Masiva (CSV)</button>
            </div>
            <div className="mt-4">
              {generationMode === 'csv' ? (
                <div className="text-center p-4 border-2 border-dashed rounded-lg">
                  <FiUploadCloud className="mx-auto text-4xl text-blue-500" />
                  <input id="csv-upload" type="file" accept=".csv" onChange={(e) => setCsvFile(e.target.files[0])} className="hidden" />
                  <label htmlFor="csv-upload" className="mt-2 cursor-pointer text-blue-600 font-semibold">Seleccionar archivo CSV</label>
                  {csvFile && <p className="mt-1 text-xs text-green-600">Cargado: {csvFile.name}</p>}
                </div>
              ) : (
                <div className="relative">
                  <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type="text" placeholder="Escribe un nombre para previsualizar..." value={manualName} onChange={(e) => setManualName(e.target.value)} className="w-full p-3 pl-10 border rounded-lg" />
                </div>
              )}
            </div>
          </div>
        </div>

        {activeTemplate && <GeneratorToolbar coordinates={coordinates} onCoordinatesChange={setCoordinates} fontSize={fontSize} onFontSizeChange={setFontSize} fontFamily={fontFamily} onFontFamilyChange={setFontFamily} textColor={textColor} onTextColorChange={setTextColor} />}
        
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">3. Previsualización y Configuración de Área</h2>
          <div className="w-full h-[600px]">
            {activeTemplate ? <InteractivePreviewer file={`${API_URL}${activeTemplate.file_path}`} coordinates={coordinates} onCoordinatesChange={setCoordinates} previewText={manualName} fontSize={fontSize} fontFamily={fontFamily} textColor={textColor} /> : <div className="w-full h-full bg-gray-200 rounded-lg flex items-center justify-center"><p className="text-gray-500">Selecciona una plantilla para previsualizarla.</p></div>}
          </div>
        </div>

        <div className="mt-8">
          <button onClick={handleGenerate} disabled={isGenerateDisabled} className="w-full py-4 text-lg font-medium text-white bg-blue-600 rounded-md shadow-sm hover:bg-blue-700 disabled:bg-gray-400">
            {processing ? statusMessage : (generationMode === 'manual' ? 'Generar Certificado' : 'Generar Certificados (ZIP)')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default GeneratorPage;