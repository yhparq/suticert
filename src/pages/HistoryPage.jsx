import { FaHistory } from 'react-icons/fa';

const HistoryPage = () => {
  return (
    <div className="bg-gray-50 min-h-full p-8 sm:p-12">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center mb-8">
          <FaHistory className="text-4xl text-blue-600 mr-4" />
          <h1 className="text-4xl font-bold text-gray-800">Historial de Generaciones</h1>
        </div>
        <div className="bg-white p-8 rounded-xl shadow-md text-center">
          <h2 className="text-2xl font-semibold text-gray-700">Próximamente</h2>
          <p className="mt-4 text-gray-600">
            Esta sección está en construcción.
          </p>
        </div>
      </div>
    </div>
  );
};

export default HistoryPage;