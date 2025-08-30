import { useState, useRef, useEffect } from 'react';
import { FaFilePdf, FaFileImage, FaUpload, FaHistory, FaSearchPlus, FaSearchMinus, FaEye, FaTrash, FaCheckCircle } from 'react-icons/fa';
import { Document, Page, pdfjs } from 'react-pdf';
import axios from 'axios';

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.js`;

const API_URL = 'http://localhost:4000';

const TemplatesPage = ({ onTemplateSelect }) => {
  const [fileToUpload, setFileToUpload] = useState(null);
  const [templateHistory, setTemplateHistory] = useState([]);
  const [notification, setNotification] = useState('');
  const fileInputRef = useRef(null);
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [scale, setScale] = useState(1.0);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/templates`);
      setTemplateHistory(Array.isArray(response.data.data) ? response.data.data : []);
    } catch (error) {
      console.error("Error al cargar el historial:", error);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && (file.type === 'application/pdf' || file.type.startsWith('image/'))) {
      setFileToUpload(file);
      setNotification(`Archivo seleccionado: ${file.name}`);
      setPageNumber(1);
      setScale(1.0);
    } else {
      setFileToUpload(null);
    }
  };

  const handleSaveTemplate = async () => {
    if (!fileToUpload) {
      alert("Por favor, selecciona un archivo primero.");
      return;
    }
    const formData = new FormData();
    formData.append('templateFile', fileToUpload);
    formData.append('coord_x', 0);
    formData.append('coord_y', 0);

    try {
      setNotification('Guardando plantilla...');
      await axios.post(`${API_URL}/api/templates`, formData);
      setNotification('¡Plantilla guardada con éxito!');
      setFileToUpload(null);
      fileInputRef.current.value = "";
      fetchHistory();
      setTimeout(() => setNotification(''), 3000);
    } catch (error) {
      console.error("Error al guardar la plantilla:", error);
      alert("Ocurrió un error al guardar la plantilla.");
      setNotification('');
    }
  };

  const handleViewTemplate = (template) => {
    fetch(`${API_URL}${template.file_path}`)
      .then(res => res.blob())
      .then(blob => {
        const file = new File([blob], template.name, { type: template.file_type });
        setFileToUpload(file);
        window.scrollTo({ top: 0, behavior: 'smooth' }); // Sube al visor
      });
  };

  const handleDeleteTemplate = async (templateId) => {
    if (window.confirm("¿Estás seguro de que quieres eliminar esta plantilla? Esta acción no se puede deshacer.")) {
      try {
        await axios.delete(`${API_URL}/api/templates/${templateId}`);
        fetchHistory(); // Recarga el historial para reflejar el cambio
      } catch (error) {
        console.error("Error al eliminar la plantilla:", error);
        alert("No se pudo eliminar la plantilla.");
      }
    }
  };

  const handleSelectTemplate = (template) => {
    // Aquí pasamos el objeto completo de la plantilla a la App principal
    onTemplateSelect(template);
  };

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
  };

  const renderPreview = () => {
    if (!fileToUpload) return <p className="text-gray-500">Selecciona un archivo o "Ver" uno del historial.</p>;
    const fileUrl = URL.createObjectURL(fileToUpload);
    if (fileToUpload.type.startsWith('image/')) {
      return <img src={fileUrl} style={{ transform: `scale(${scale})` }} className="max-w-full max-h-full object-contain transition-transform duration-200" />;
    }
    if (fileToUpload.type === 'application/pdf') {
      return <Document file={fileUrl} onLoadSuccess={onDocumentLoadSuccess}><Page pageNumber={pageNumber} scale={scale} /></Document>;
    }
    return null;
  };

  return (
    <div className="bg-gray-50 min-h-full p-8 sm:p-12">
      <div className="max-w-5xl mx-auto">
        {/* ... (Título y sección de subida sin cambios) ... */}
        <div className="bg-white p-8 rounded-xl shadow-md mb-12">
          <h2 className="text-2xl font-semibold text-gray-700 mb-6">Sube una Nueva Plantilla</h2>
          <div className="flex items-center space-x-4">
            <input type="file" accept="application/pdf,image/*" onChange={handleFileChange} ref={fileInputRef} className="hidden" />
            <button onClick={() => fileInputRef.current.click()} className="flex-shrink-0 px-4 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition-all">
              <FaUpload className="mr-2" />
              Seleccionar Archivo
            </button>
            <div className="flex-grow p-3 bg-gray-100 rounded-lg text-sm text-gray-600 truncate">
              {notification || "Ningún archivo seleccionado"}
            </div>
            <button onClick={handleSaveTemplate} disabled={!fileToUpload} className="flex-shrink-0 px-4 py-3 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 transition-all disabled:bg-gray-400 disabled:cursor-not-allowed">
              Guardar Plantilla
            </button>
          </div>
          {fileToUpload && (
            <div className="mt-8">
              <h3 className="text-xl font-semibold text-gray-700 mb-4">Previsualización</h3>
              <div className="flex justify-center items-center space-x-4 mb-4 bg-gray-100 p-2 rounded-lg">
                <button onClick={() => setScale(s => Math.max(0.5, s - 0.1))} className="p-2 rounded-full hover:bg-gray-200"><FaSearchMinus /></button>
                <span className="text-sm font-semibold">{(scale * 100).toFixed(0)}%</span>
                <button onClick={() => setScale(s => Math.min(2.5, s + 0.1))} className="p-2 rounded-full hover:bg-gray-200"><FaSearchPlus /></button>
                {fileToUpload.type === 'application/pdf' && numPages && (
                  <>
                    <span className="w-px h-5 bg-gray-300"></span>
                    <button onClick={() => setPageNumber(p => Math.max(1, p - 1))} disabled={pageNumber <= 1}>&lt;</button>
                    <span className="text-sm">Página {pageNumber} de {numPages}</span>
                    <button onClick={() => setPageNumber(p => Math.min(numPages, p + 1))} disabled={pageNumber >= numPages}>&gt;</button>
                  </>
                )}
              </div>
              <div className="w-full h-[500px] bg-gray-200 rounded-lg flex items-center justify-center border overflow-auto">
                {renderPreview()}
              </div>
            </div>
          )}
        </div>

        <div className="mt-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center"><FaHistory className="mr-3 text-blue-600" />Historial de Plantillas</h2>
          <div className="bg-white p-6 rounded-xl shadow-md">
            {templateHistory.length > 0 ? (
              <table className="w-full text-left">
                <thead><tr className="border-b"><th className="p-4">Nombre</th><th className="p-4 text-center">Acciones</th></tr></thead>
                <tbody>
                  {templateHistory.map((template) => (
                    <tr key={template.id} className="border-b last:border-b-0 hover:bg-gray-50">
                      <td className="p-4 flex items-center">
                        {template.file_type.startsWith('image/') ? <FaFileImage className="text-green-500 mr-3" /> : <FaFilePdf className="text-red-500 mr-3" />}
                        <span className="truncate font-medium">{template.name}</span>
                      </td>
                      <td className="p-4 text-center">
                        <div className="flex justify-center items-center space-x-2">
                          <button onClick={() => handleViewTemplate(template)} className="p-2 text-gray-500 hover:text-blue-600" title="Ver"><FaEye /></button>
                          <button onClick={() => handleDeleteTemplate(template.id)} className="p-2 text-gray-500 hover:text-red-600" title="Eliminar"><FaTrash /></button>
                          <button onClick={() => handleSelectTemplate(template)} className="px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors">
                            <FaCheckCircle className="mr-2 inline" />
                            Seleccionar
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className="text-center text-gray-500 py-4">No hay plantillas guardadas.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemplatesPage;