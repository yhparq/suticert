import { FiUploadCloud, FiFileText, FiSettings, FiDownload, FiZap, FiClock, FiCheckCircle } from 'react-icons/fi';

const HomePage = ({ onNavigate }) => {
  return (
    <div className="bg-white min-h-full flex flex-col hero-pattern">
      <div className="flex-grow flex">
        {/* Hero Section */}
        <div className="w-full lg:w-3/5 flex flex-col justify-center p-8 sm:p-12">
          <div className="text-left max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-400 pb-2">
              Bienvenido a SutiCert
            </h1>
            <p className="mt-6 text-lg md:text-xl text-gray-600">
              La solución definitiva para automatizar la creación de certificados y diplomas. Transforma listas de nombres en documentos profesionales en cuestión de segundos.
            </p>
            <button 
              onClick={() => onNavigate('Generador')}
              className="mt-12 px-10 py-5 bg-gradient-to-r from-blue-600 to-blue-500 text-white text-xl font-semibold rounded-full shadow-2xl hover:shadow-blue-400/40 transition-all transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300"
            >
              Empezar a Generar Ahora
            </button>
          </div>
        </div>
        
        {/* Benefits Section */}
        <div className="hidden lg:flex w-2/5 bg-gradient-to-b from-blue-50 to-blue-100 p-12 flex-col justify-center border-l border-blue-200">
          <h2 className="text-3xl font-bold text-gray-800 mb-12">Beneficios Clave</h2>
          <div className="space-y-10">
            <div className="flex items-start gap-5">
              <div className="flex-shrink-0 bg-blue-200 p-4 rounded-full">
                <FiClock className="text-3xl text-blue-700" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-1">Ahorro de Tiempo Masivo</h3>
                <p className="text-gray-600">Convierte horas de trabajo manual en segundos de procesamiento automático.</p>
              </div>
            </div>
            <div className="flex items-start gap-5">
              <div className="flex-shrink-0 bg-blue-200 p-4 rounded-full">
                <FiCheckCircle className="text-3xl text-blue-700" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-1">Cero Errores</h3>
                <p className="text-gray-600">Elimina los errores de tipeo al generar certificados directamente desde tu lista de origen.</p>
              </div>
            </div>
            <div className="flex items-start gap-5">
              <div className="flex-shrink-0 bg-blue-200 p-4 rounded-full">
                <FiZap className="text-3xl text-blue-700" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-1">Flexibilidad Total</h3>
                <p className="text-gray-600">Usa tus propias plantillas PDF o de imagen y personaliza el texto a tu gusto.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-gray-50/70 py-20 p-4 sm:p-6 border-t border-gray-200">
        <div className="w-full">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Un Proceso Sencillo en 4 Pasos
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            <div className="bg-white p-8 rounded-xl border-t-4 border-blue-500 shadow-lg text-center transform transition-transform hover:-translate-y-2">
              <FiUploadCloud className="text-5xl text-blue-500 mb-5 mx-auto" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">1. Carga tus Datos</h3>
              <p className="text-gray-600">Prepara un archivo CSV o Excel con la lista de nombres.</p>
            </div>
            <div className="bg-white p-8 rounded-xl border-t-4 border-blue-500 shadow-lg text-center transform transition-transform hover:-translate-y-2">
              <FiFileText className="text-5xl text-blue-500 mb-5 mx-auto" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">2. Sube tu Plantilla</h3>
              <p className="text-gray-600">Sube tu diseño en PDF, PNG o JPG en la sección "Plantillas".</p>
            </div>
            <div className="bg-white p-8 rounded-xl border-t-4 border-blue-500 shadow-lg text-center transform transition-transform hover:-translate-y-2">
              <FiSettings className="text-5xl text-blue-500 mb-5 mx-auto" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">3. Personaliza y Genera</h3>
              <p className="text-gray-600">Ajusta el texto y genera todos los documentos con un solo clic.</p>
            </div>
            <div className="bg-white p-8 rounded-xl border-t-4 border-blue-500 shadow-lg text-center transform transition-transform hover:-translate-y-2">
              <FiDownload className="text-5xl text-blue-500 mb-5 mx-auto" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">4. Descarga el ZIP</h3>
              <p className="text-gray-600">Obtén un .zip con todos los certificados listos para distribuir.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
