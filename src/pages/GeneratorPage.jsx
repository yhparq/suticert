import { useState, useEffect } from 'react';
import { FaMagic } from 'react-icons/fa';
import { FiUploadCloud, FiFileText, FiUser, FiGrid, FiEdit, FiEye } from 'react-icons/fi';
import InteractivePreviewer from '../components/InteractivePreviewer';
import GeneratorToolbar from '../components/GeneratorToolbar';
import Papa from 'papaparse';
import * as XLSX from 'xlsx';
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';

const API_URL = 'http://localhost:4000';

const GeneratorPage = ({ activeTemplate }) => {
  const [nameList, setNameList] = useState([]);
  const [fileName, setFileName] = useState('');
  const [manualName, setManualName] = useState('');
  const [generationMode, setGenerationMode] = useState('manual');
  const [processing, setProcessing] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  
  const [coordinates, setCoordinates] = useState(null);
  const [fontSize, setFontSize] = useState(50);
  const [fontFamily, setFontFamily] = useState('Helvetica');
  const [textColor, setTextColor] = useState('#000000');
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [isUnderline, setIsUnderline] = useState(false);
  const [textCase, setTextCase] = useState('normal');
  const [customFont, setCustomFont] = useState(null);

  useEffect(() => {
    if (activeTemplate) {
      setCoordinates({ x: activeTemplate.coord_x, y: activeTemplate.coord_y });
    }
  }, [activeTemplate]);

  const handleFileLoad = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setFileName(file.name);
    const reader = new FileReader();

    reader.onload = (e) => {
      const data = e.target.result;
      let names = [];

      try {
        if (file.name.endsWith('.csv')) {
          Papa.parse(data, {
            header: true,
            skipEmptyLines: true,
            complete: (results) => {
              if (results.errors.length > 0) {
                throw new Error('Error al parsear el archivo CSV.');
              }
              const firstColumn = results.meta.fields[0];
              names = results.data.map(row => row[firstColumn]).filter(Boolean);
              setNameList(names);
            }
          });
        } else if (file.name.endsWith('.xlsx') || file.name.endsWith('.xls')) {
          const workbook = XLSX.read(data, { type: 'binary' });
          const sheetName = workbook.SheetNames[0];
          const worksheet = workbook.Sheets[sheetName];
          const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
          
          names = jsonData.slice(1).map(row => row[0]).filter(Boolean);
          setNameList(names);
        }
      } catch (error) {
        alert(`Error al procesar el archivo: ${error.message}`);
        setFileName('');
        setNameList([]);
      }
    };

    if (file.name.endsWith('.csv')) {
      reader.readAsText(file);
    } else {
      reader.readAsBinaryString(file);
    }
  };

  const handleLoadCustomFont = async () => {
    if (!window.showOpenFilePicker) {
      alert('Tu navegador no soporta la API para seleccionar archivos locales de esta forma. Intenta con Chrome o Edge.');
      return;
    }
    try {
      const [fontHandle] = await window.showOpenFilePicker({
        types: [{
          description: 'Fuentes',
          accept: { 'font/*': ['.ttf', '.otf', '.woff', '.woff2'] }
        }],
      });
      const file = await fontHandle.getFile();
      const fontBytes = await file.arrayBuffer();
      setCustomFont({ name: file.name, bytes: fontBytes });
      setFontFamily(file.name);
    } catch (error) {
      console.error('Error al cargar la fuente:', error);
    }
  };

  const handleGenerate = async () => {
    if (!activeTemplate || !coordinates) {
      alert("Por favor, selecciona una plantilla y define las coordenadas.");
      return;
    }

    setProcessing(true);
    setStatusMessage('Iniciando proceso...');

    try {
      const templateResponse = await fetch(`${API_URL}${activeTemplate.file_path}`);
      if (!templateResponse.ok) throw new Error('No se pudo cargar la plantilla.');
      const templateBytes = await templateResponse.arrayBuffer();
      
      const color = rgb(
        parseInt(textColor.slice(1, 3), 16) / 255,
        parseInt(textColor.slice(3, 5), 16) / 255,
        parseInt(textColor.slice(5, 7), 16) / 255
      );

      const namesToProcess = generationMode === 'manual' ? [manualName] : nameList;
      if (namesToProcess.length === 0 || !namesToProcess[0]) {
        throw new Error("No hay nombres para generar.");
      }
      
      const getFont = async (pdfDoc) => {
        if (customFont) return await pdfDoc.embedFont(customFont.bytes);

        const baseFont = fontFamily.replace('-Roman', '');
        if (isBold && isItalic) {
            if (baseFont === 'Times') return await pdfDoc.embedFont(StandardFonts.TimesRomanBoldItalic);
            return await pdfDoc.embedFont(StandardFonts[`${baseFont}BoldOblique`] || StandardFonts.HelveticaBoldOblique);
        }
        if (isBold) {
            if (baseFont === 'Times') return await pdfDoc.embedFont(StandardFonts.TimesRomanBold);
            return await pdfDoc.embedFont(StandardFonts[`${baseFont}Bold`] || StandardFonts.HelveticaBold);
        }
        if (isItalic) {
            if (baseFont === 'Times') return await pdfDoc.embedFont(StandardFonts.TimesRomanItalic);
            return await pdfDoc.embedFont(StandardFonts[`${baseFont}Oblique`] || StandardFonts.HelveticaOblique);
        }
        return await pdfDoc.embedFont(StandardFonts[fontFamily] || StandardFonts.Helvetica);
      };

      const zip = new JSZip();
      for (let i = 0; i < namesToProcess.length; i++) {
        let name = namesToProcess[i];
        if (textCase === 'uppercase') name = name.toUpperCase();
        if (textCase === 'lowercase') name = name.toLowerCase();
        
        setStatusMessage(`Procesando ${i + 1}/${namesToProcess.length}: ${name}`);
        
        let pdfDoc;
        const templateBytesClone = templateBytes.slice(0);

        if (activeTemplate.file_type.startsWith('image/')) {
            pdfDoc = await PDFDocument.create();
            const image = activeTemplate.file_type === 'image/png' 
                ? await pdfDoc.embedPng(templateBytesClone) 
                : await pdfDoc.embedJpg(templateBytesClone);
            const page = pdfDoc.addPage([image.width, image.height]);
            page.drawImage(image, { x: 0, y: 0, width: image.width, height: image.height });
        } else {
            pdfDoc = await PDFDocument.load(templateBytesClone);
        }
        const font = await getFont(pdfDoc);
        const pages = pdfDoc.getPages();
        const firstPage = pages[0];
        
        const textWidth = font.widthOfTextAtSize(name, fontSize);
        const textHeight = font.heightAtSize(fontSize);

        const centeredX = coordinates.x - (textWidth / 2);
        const centeredY = coordinates.y - (textHeight / 2);

        firstPage.drawText(name, { x: centeredX, y: centeredY, font, size: fontSize, color });
        
        if (isUnderline) {
            const descent = font.getDescent(fontSize);
            firstPage.drawLine({
                start: { x: centeredX, y: centeredY + descent - 2 },
                end: { x: centeredX + textWidth, y: centeredY + descent - 2 },
                thickness: 1,
                color: color,
            });
        }

        const pdfBytes = await pdfDoc.save();

        if (namesToProcess.length === 1) {
          saveAs(new Blob([pdfBytes], { type: 'application/pdf' }), `${name.replace(/ /g, '_')}_certificado.pdf`);
          break;
        }
        zip.file(`${name.replace(/ /g, '_')}.pdf`, pdfBytes);
      }

      if (namesToProcess.length > 1) {
        setStatusMessage('Comprimiendo archivos...');
        const zipBlob = await zip.generateAsync({ type: 'blob' });
        saveAs(zipBlob, 'certificados.zip');
        
        // Guardar en el historial
        try {
          await axios.post(`${API_URL}/api/history`, {
            template_name: activeTemplate.name,
            certificate_count: namesToProcess.length
          });
        } catch (historyError) {
          console.error("No se pudo guardar en el historial:", historyError);
          // Opcional: notificar al usuario que el historial no se guardó.
        }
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

  const isGenerateDisabled = !activeTemplate || !coordinates || (generationMode === 'manual' && !manualName) || (generationMode !== 'manual' && nameList.length === 0) || processing;

  return (
    <div className="bg-white min-h-full p-4 sm:p-6">
      <div className="w-full">
        {/* Header */}
        <div className="text-left mb-10">
          <div className="flex items-center gap-4">
            <FaMagic className="text-5xl text-blue-600" />
            <div>
              <h1 className="text-4xl font-bold text-gray-800">Generador de Certificados</h1>
              <p className="mt-2 text-lg text-gray-600">Personaliza tu plantilla, carga tus datos y crea tus certificados.</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Columna de Configuración */}
          <div className="lg:col-span-4 space-y-8 bg-gradient-to-b from-gray-50 to-gray-100 p-6 rounded-2xl border border-gray-200">
            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
              <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-500 mb-4 flex items-center gap-3"><FiGrid /> 1. Plantilla Activa</h2>
              {activeTemplate ? (
                <div className="text-center bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <FiFileText className="mx-auto text-5xl text-blue-500" />
                  <p className="mt-2 font-semibold truncate text-blue-900">{activeTemplate.name}</p>
                </div>
              ) : (
                <div className="text-center text-gray-500 bg-gray-100 p-4 rounded-lg border border-gray-200">
                  <p>Ve a "Plantillas" para seleccionar una.</p>
                </div>
              )}
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
              <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-500 mb-4 flex items-center gap-3"><FiEdit /> 2. Modo de Generación</h2>
              <div className="flex rounded-lg bg-gray-100 p-1">
                <button onClick={() => setGenerationMode('manual')} className={`w-full p-2 rounded-md font-semibold transition-colors ${generationMode === 'manual' ? 'bg-blue-500 text-white shadow' : 'text-gray-600 hover:bg-gray-200'}`}>Manual</button>
                <button onClick={() => setGenerationMode('csv')} className={`w-full p-2 rounded-md font-semibold transition-colors ${generationMode === 'csv' ? 'bg-blue-500 text-white shadow' : 'text-gray-600 hover:bg-gray-200'}`}>Masiva</button>
              </div>
              <div className="mt-4">
                {generationMode !== 'manual' ? (
                  <div className="text-center p-4 border-2 border-dashed rounded-lg hover:border-blue-400 transition-colors">
                    <FiUploadCloud className="mx-auto text-4xl text-blue-500" />
                    <input id="file-upload" type="file" accept=".csv, .xlsx, .xls" onChange={handleFileLoad} className="hidden" />
                    <label htmlFor="file-upload" className="mt-2 cursor-pointer text-blue-600 font-semibold">Seleccionar archivo</label>
                    {fileName && <p className="mt-1 text-xs text-green-600">Cargado: {fileName} ({nameList.length} nombres)</p>}
                  </div>
                ) : (
                  <div className="relative">
                    <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type="text" placeholder="Escribe un nombre..." value={manualName} onChange={(e) => setManualName(e.target.value)} className="w-full p-3 pl-10 border rounded-lg bg-gray-50 focus:bg-white" />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Columna de Previsualización */}
          <div className="lg:col-span-8">
            <div className="bg-white p-6 rounded-xl shadow-2xl border-t-4 border-blue-500 h-full flex flex-col">
              <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-3"><FiEye /> 3. Previsualización y Ajustes</h2>
              {activeTemplate && <GeneratorToolbar 
                coordinates={coordinates} onCoordinatesChange={setCoordinates} 
                fontSize={fontSize} onFontSizeChange={setFontSize} 
                fontFamily={fontFamily} onFontFamilyChange={setFontFamily} 
                textColor={textColor} onTextColorChange={setTextColor}
                isBold={isBold} onBoldChange={setIsBold}
                isItalic={isItalic} onItalicChange={setIsItalic}
                isUnderline={isUnderline} onUnderlineChange={setIsUnderline}
                textCase={textCase} onTextCaseChange={setTextCase}
                onLoadCustomFont={handleLoadCustomFont}
              />}
              <div className="w-full flex-grow h-[600px] mt-4">
                {activeTemplate ? <InteractivePreviewer 
                  file={`${API_URL}${activeTemplate.file_path}`} 
                  coordinates={coordinates} 
                  onCoordinatesChange={setCoordinates} 
                  previewText={manualName} 
                  fontSize={fontSize} 
                  fontFamily={fontFamily} 
                  textColor={textColor}
                  isBold={isBold}
                  isItalic={isItalic}
                  isUnderline={isUnderline}
                  textCase={textCase}
                  customFontName={customFont?.name}
                /> : <div className="w-full h-full bg-gray-100 rounded-lg flex items-center justify-center border"><p className="text-gray-500">Selecciona una plantilla para previsualizarla.</p></div>}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <button 
            onClick={handleGenerate} 
            disabled={isGenerateDisabled} 
            className="w-full py-5 text-xl font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-500 rounded-full shadow-2xl hover:shadow-blue-400/40 transition-all transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300 disabled:bg-gray-400 disabled:shadow-none disabled:scale-100"
          >
            {processing ? statusMessage : (generationMode === 'manual' ? 'Generar Certificado' : `Generar ${nameList.length > 0 ? nameList.length : ''} Certificados (ZIP)`)}
          </button>
        </div>
      </div>
    </div>
  );
};

export default GeneratorPage;