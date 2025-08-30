import { FaBell, FaUserCircle } from 'react-icons/fa';

const Toolbar = ({ pageTitle }) => {
  return (
    <div className="bg-white h-16 flex items-center justify-between px-6 border-b border-gray-200 shadow-sm">
      {/* Título de la Página */}
      <h1 className="text-xl font-semibold text-gray-800">{pageTitle}</h1>

      {/* Iconos de la Derecha (ejemplos para el futuro) */}
      <div className="flex items-center space-x-4">
        <button className="p-2 rounded-full text-gray-500 hover:bg-gray-100 hover:text-gray-700">
          <FaBell size={20} />
        </button>
        <button className="p-2 rounded-full text-gray-500 hover:bg-gray-100 hover:text-gray-700">
          <FaUserCircle size={20} />
        </button>
      </div>
    </div>
  );
};

export default Toolbar;