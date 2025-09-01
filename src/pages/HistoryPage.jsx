import { useState, useEffect } from 'react';
import axios from 'axios';
import { FaHistory } from 'react-icons/fa';
import { FiRefreshCw, FiFileText, FiHash } from 'react-icons/fi';

const API_URL = 'http://localhost:4000';

const HistoryPage = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_URL}/api/history`);
      setHistory(Array.isArray(response.data.data) ? response.data.data : []);
    } catch (error) {
      console.error("Error al cargar el historial:", error);
      alert("No se pudo cargar el historial.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const formatDate = (isoString) => {
    return new Date(isoString).toLocaleString('es-ES', {
      year: 'numeric', month: 'long', day: 'numeric',
      hour: '2-digit', minute: '2-digit'
    });
  };

  return (
    <div className="bg-white min-h-full p-4 sm:p-6">
      <div className="w-full">
        {/* Header */}
        <div className="text-left mb-10">
          <div className="flex items-center gap-4">
            <FaHistory className="text-5xl text-blue-600" />
            <div>
              <h1 className="text-4xl font-bold text-gray-800">Historial de Generación</h1>
              <p className="mt-2 text-lg text-gray-600">Registro de todos los lotes de certificados generados.</p>
            </div>
          </div>
        </div>

        {/* Botón de recarga */}
        <div className="mb-6 text-right">
          <button 
            onClick={fetchHistory} 
            disabled={loading}
            className="px-4 py-2 bg-blue-500 text-white font-semibold rounded-lg shadow-md hover:bg-blue-600 transition-colors flex items-center gap-2 disabled:bg-gray-400"
          >
            <FiRefreshCw className={loading ? 'animate-spin' : ''} />
            {loading ? 'Cargando...' : 'Recargar'}
          </button>
        </div>

        {/* Tabla de Historial */}
        <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-4 text-sm font-semibold text-gray-600 uppercase tracking-wider flex items-center gap-2"><FiFileText /> Plantilla Utilizada</th>
                  <th className="p-4 text-sm font-semibold text-gray-600 uppercase tracking-wider text-center"><FiHash /> Certificados</th>
                  <th className="p-4 text-sm font-semibold text-gray-600 uppercase tracking-wider">Fecha de Generación</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {loading ? (
                  <tr><td colSpan="3" className="p-8 text-center text-gray-500">Cargando historial...</td></tr>
                ) : history.length > 0 ? (
                  history.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50">
                      <td className="p-4 font-medium text-gray-800">{item.template_name}</td>
                      <td className="p-4 text-center text-gray-600">{item.certificate_count}</td>
                      <td className="p-4 text-gray-600">{formatDate(item.generated_at)}</td>
                    </tr>
                  ))
                ) : (
                  <tr><td colSpan="3" className="p-8 text-center text-gray-500">No hay registros en el historial.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HistoryPage;
