import { FiUploadCloud, FiFileText, FiSettings, FiDownload } from 'react-icons/fi';

const HomePage = () => {
  return (
    <div className="bg-gray-50 min-h-full p-8 sm:p-12">
      <div className="max-w-7xl mx-auto">
        
        {/* Hero Section */}
        <div className="text-center py-12">
          <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-400 pb-2">
            SutiCert
          </h1>
          <p className="mt-4 text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            La solución inteligente para automatizar la creación de certificados y diplomas. Ahorra tiempo, elimina errores.
          </p>
          <button 
            disabled 
            className="mt-8 px-8 py-3 bg-blue-600 text-white text-lg font-semibold rounded-full shadow-lg hover:bg-blue-700 transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Empezar a Generar
          </button>
        </div>

        {/* Features Section */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Un Proceso Sencillo en 4 Pasos
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Card 1 */}
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300">
              <FiUploadCloud className="text-4xl text-blue-500 mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">1. Carga tus Datos</h3>
              <p className="text-gray-600">
                Prepara un archivo CSV simple con la lista de nombres. Una columna es todo lo que necesitas.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300">
              <FiFileText className="text-4xl text-blue-500 mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">2. Sube tu Plantilla</h3>
              <p className="text-gray-600">
                Selecciona tu diseño de certificado base en formato PDF. Nosotros nos encargamos del resto.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300">
              <FiSettings className="text-4xl text-blue-500 mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">3. Procesamiento Automático</h3>
              <p className="text-gray-600">
                Nuestra herramienta inserta cada nombre en la plantilla, creando un archivo único por cada uno.
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300">
              <FiDownload className="text-4xl text-blue-500 mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">4. Descarga el ZIP</h3>
              <p className="text-gray-600">
                Obtén un archivo .zip perfectamente organizado con todos los certificados listos para distribuir.
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default HomePage;