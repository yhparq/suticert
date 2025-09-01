import { useState, useRef, useEffect } from 'react';
import { FaFilePdf, FaFileImage, FaUpload, FaTrash, FaCheckCircle } from 'react-icons/fa';
import { FiGrid, FiPlusCircle } from 'react-icons/fi';
import { Document, Page, pdfjs } from 'react-pdf';
import axios from 'axios';
import { useDropzone } from 'react-dropzone';

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.js`;

const API_URL = 'http://localhost:4000';

const TemplatesPage = ({ onTemplateSelect }) => {
  const [fileToUpload, setFileToUpload] = useState(null);
  const [templateHistory, setTemplateHistory] = useState([]);
  const [notification, setNotification] = useState('');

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

  const onDrop = (acceptedFiles) => {
    const file = acceptedFiles[0];
    if (file && (file.type === 'application/pdf' || file.type.startsWith('image/'))) {
      setFileToUpload(file);
    } else {
      alert("Formato de archivo no soportado. Por favor, sube un PDF o una imagen.");
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop, multiple: false });

  const handleSaveTemplate = async () => {
    if (!fileToUpload) {
      alert("Por favor, selecciona un archivo primero.");
      return;
    }
    const formData = new FormData();
    formData.append('templateFile', fileToUpload);
    formData.append('coord_x', 100); // Default coordinates
    formData.append('coord_y', 100);

    try {
      setNotification('Guardando plantilla...');
      await axios.post(`${API_URL}/api/templates`, formData);
      setNotification('¡Plantilla guardada con éxito!');
      setFileToUpload(null);
      fetchHistory();
      setTimeout(() => setNotification(''), 3000);
    } catch (error) {
      console.error("Error al guardar la plantilla:", error);
      alert("Ocurrió un error al guardar la plantilla.");
      setNotification('');
    }
  };

  const handleDeleteTemplate = async (templateId) => {
    if (window.confirm("¿Estás seguro de que quieres eliminar esta plantilla?")) {
      try {
        await axios.delete(`${API_URL}/api/templates/${templateId}`);
        fetchHistory();
      } catch (error) {
        console.error("Error al eliminar la plantilla:", error);
        alert("No se pudo eliminar la plantilla.");
      }
    }
  };

  const handleSelectTemplate = (template) => {
    onTemplateSelect(template);
  };

  const TemplatePreview = ({ file }) => (
    <div className="w-full h-40 bg-gray-200 rounded-t-lg flex items-center justify-center overflow-hidden">
      {file.file_type.startsWith('image/') ? (
        <img src={`${API_URL}${file.file_path}`} className="h-full w-full object-cover" alt={file.name} />
      ) : (
        <Document file={`${API_URL}${file.file_path}`}>
          <Page pageNumber={1} height={160} renderTextLayer={false} renderAnnotationLayer={false} />
        </Document>
      )}
    </div>
  );

  return (
    <div className="bg-white min-h-full p-4 sm:p-6 hero-pattern">
      <div className="w-full">
        {/* Header */}
        <div className="text-left mb-10">
          <div className="flex items-center gap-4">
            <FiGrid className="text-5xl text-blue-600" />
            <div>
              <h1 className="text-4xl font-bold text-gray-800">Gestor de Plantillas</h1>
              <p className="mt-2 text-lg text-gray-600">Añade, visualiza y gestiona tus plantillas para los certificados.</p>
            </div>
          </div>
        </div>

        {/* Add Template Card */}
        <div className="bg-gradient-to-br from-blue-50 to-indigo-100 p-8 rounded-2xl shadow-lg border border-blue-200 mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-3"><FiPlusCircle /> Añadir Nueva Plantilla</h2>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div {...getRootProps()} className={`p-10 text-center border-2 border-dashed rounded-xl cursor-pointer transition-colors ${isDragActive ? 'bg-blue-200 border-blue-500' : 'bg-white border-gray-300 hover:border-blue-400'}`}>
              <input {...getInputProps()} />
              <FaUpload className="text-5xl text-blue-500 mx-auto mb-4" />
              {fileToUpload ? (
                <p className="text-green-600 font-semibold">{fileToUpload.name}</p>
              ) : (
                <p className="text-gray-500">Arrastra un archivo aquí, o haz clic para seleccionar (PDF, PNG, JPG)</p>
              )}
            </div>
            <div className="text-center">
              <button onClick={handleSaveTemplate} disabled={!fileToUpload} className="w-full py-4 text-lg font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-500 rounded-full shadow-xl hover:shadow-blue-400/40 transition-all transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300 disabled:bg-gray-400 disabled:shadow-none disabled:scale-100">
                Guardar Plantilla
              </button>
              {notification && <p className="mt-4 text-sm text-gray-600">{notification}</p>}
            </div>
          </div>
        </div>

        {/* Template Gallery */}
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-8">Plantillas Existentes</h2>
          {templateHistory.length > 0 ? (
            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {templateHistory.map((template) => (
                <div key={template.id} className="bg-white rounded-lg shadow-lg border border-gray-200 flex flex-col overflow-hidden transform transition-transform hover:-translate-y-2">
                  <TemplatePreview file={template} />
                  <div className="p-4 flex flex-col flex-grow">
                    <div className="flex items-center gap-2 mb-2">
                      {template.file_type.startsWith('image/') ? <FaFileImage className="text-green-500" /> : <FaFilePdf className="text-red-500" />}
                      <p className="font-semibold text-gray-700 truncate flex-grow">{template.name}</p>
                    </div>
                    <div className="mt-auto pt-4 flex gap-2">
                      <button onClick={() => handleDeleteTemplate(template.id)} className="p-2 text-gray-500 hover:text-red-600" title="Eliminar"><FaTrash /></button>
                      <button onClick={() => handleSelectTemplate(template)} className="w-full px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
                        <FaCheckCircle />
                        Seleccionar
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center text-gray-500 bg-gray-100 p-10 rounded-lg border border-gray-200">
              <p>No hay plantillas guardadas. ¡Sube la primera!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TemplatesPage;
