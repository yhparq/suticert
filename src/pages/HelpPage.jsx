import { FiHelpCircle, FiFileText, FiUpload, FiSettings, FiDownload, FiAlertTriangle, FiInfo } from 'react-icons/fi';

const HelpPage = () => {
  return (
    <div className="bg-white min-h-full flex">
      {/* Main Content */}
      <div className="w-full lg:w-3/5 p-8 sm:p-12">
        {/* Header */}
        <div className="text-left mb-12">
          <div className="flex items-center gap-4">
            <FiHelpCircle className="text-5xl text-blue-600" />
            <div>
              <h1 className="text-4xl font-bold text-gray-800">Centro de Ayuda</h1>
              <p className="mt-2 text-lg text-gray-600">Todo lo que necesitas saber para usar SutiCert.</p>
            </div>
          </div>
        </div>

        {/* Guía Rápida */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-10">Guía Rápida en 4 Pasos</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
              <FiFileText className="text-4xl text-blue-500 mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">1. Prepara tus Datos</h3>
              <p className="text-gray-600">Crea un archivo CSV o Excel con los nombres en la primera columna.</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
              <FiUpload className="text-4xl text-blue-500 mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">2. Sube tu Plantilla</h3>
              <p className="text-gray-600">Sube tu diseño (PDF, PNG, JPG) en la sección "Plantillas".</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
              <FiSettings className="text-4xl text-blue-500 mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">3. Genera</h3>
              <p className="text-gray-600">En "Generador", selecciona la plantilla y sube tu lista de nombres.</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
              <FiDownload className="text-4xl text-blue-500 mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">4. Descarga</h3>
              <p className="text-gray-600">Obtén un .zip con todos los certificados listos para distribuir.</p>
            </div>
          </div>
        </div>

        {/* Formato de Archivos */}
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-10">Formato de Archivos (CSV / Excel)</h2>
          <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-lg shadow-md mb-6">
            <h3 className="text-xl font-semibold text-green-800 mb-3">Estructura Correcta</h3>
            <p className="text-green-700 mb-4">La aplicación solo necesita que los nombres estén en la primera columna. Cualquier otra columna será ignorada.</p>
            <pre className="bg-gray-800 text-white p-4 rounded-md text-sm">
              <code>{`Nombre,Curso
Ana García,Diseño
Carlos Sánchez,Marketing`}</code>
            </pre>
          </div>
          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-lg shadow-md">
            <div className="flex items-center gap-3">
              <FiAlertTriangle className="text-2xl text-yellow-700" />
              <h3 className="text-xl font-semibold text-yellow-800">Puntos Importantes</h3>
            </div>
            <ul className="list-disc list-inside mt-4 text-yellow-700 space-y-2">
              <li>**Cabecera:** Tu archivo siempre debe tener una fila de cabecera.</li>
              <li>**Codificación UTF-8:** Guarda tus archivos en formato UTF-8 para evitar problemas con acentos y eñes.</li>
              <li>**Archivos Excel:** La app leerá la primera hoja y la primera columna de tu archivo.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* FAQ Sidebar */}
      <div className="hidden lg:flex w-2/5 bg-gradient-to-b from-gray-50 to-gray-100 p-12 flex-col border-l border-gray-200">
        <div className="sticky top-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-10 flex items-center gap-3"><FiInfo /> Preguntas Frecuentes</h2>
          <div className="space-y-8">
            <div>
              <h4 className="text-lg font-semibold text-gray-800">¿Cuál es el número máximo de certificados que puedo generar?</h4>
              <p className="text-gray-600 mt-2">No hay un límite fijo. Para listas muy grandes (+3,000), se recomienda dividir el archivo en lotes más pequeños para un rendimiento óptimo.</p>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-gray-800">¿Puedo usar mis propias fuentes?</h4>
              <p className="text-gray-600 mt-2">¡Sí! Usa el botón de "Cargar fuente" en el generador para seleccionar un archivo de fuente (.ttf, .otf) de tu ordenador (compatible con Chrome/Edge).</p>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-gray-800">¿Qué pasa si mi plantilla es una imagen (PNG/JPG)?</h4>
              <p className="text-gray-600 mt-2">La aplicación la convertirá automáticamente. Creará un nuevo PDF de una página con tu imagen como fondo, listo para añadir el texto encima.</p>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-gray-800">¿Se guardan mis listas de nombres en algún lugar?</h4>
              <p className="text-gray-600 mt-2">No. Por tu privacidad, las listas de nombres solo se procesan en tu navegador y no se almacenan en el servidor. El historial solo guarda la cantidad de certificados generados y la plantilla usada.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpPage;