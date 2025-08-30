import { FaHome, FaMagic, FaFilePdf, FaHistory, FaQuestionCircle, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const Sidebar = ({ activePage, onMenuClick, isCollapsed, onToggle }) => {
  const menuItems = [
    { name: 'Inicio', icon: <FaHome /> },
    { name: 'Generador', icon: <FaMagic /> },
    { name: 'Plantillas', icon: <FaFilePdf /> },
    { name: 'Historial', icon: <FaHistory /> },
    { name: 'Ayuda', icon: <FaQuestionCircle /> },
  ];

  return (
    <div className={`h-screen bg-gray-800 text-gray-200 flex flex-col font-sans shadow-lg transition-all duration-300 ease-in-out ${isCollapsed ? 'w-20' : 'w-64'}`}>
      <div className="p-5 text-center border-b border-gray-700 flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'}">
        {!isCollapsed && <h1 className="text-2xl font-bold text-white tracking-wider">SutiCert</h1>}
        <button onClick={onToggle} className="text-gray-400 hover:text-white focus:outline-none">
          {isCollapsed ? <FaChevronRight size={20} /> : <FaChevronLeft size={20} />}
        </button>
      </div>
      <nav className="flex-grow p-3">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.name}>
              <a
                href="#"
                onClick={() => onMenuClick(item.name)}
                className={`flex items-center px-4 py-3 rounded-lg transition-all duration-200 ease-in-out
                  ${activePage === item.name
                    ? 'bg-blue-600 text-white shadow-md'
                    // Usamos la prop 'activePage' para determinar el estilo
                    : 'text-gray-400 hover:bg-gray-700 hover:text-white'
                  } ${isCollapsed ? 'justify-center' : ''}`}
              >
                <span className={`text-lg ${!isCollapsed ? 'mr-3' : ''}`}>{item.icon}</span>
                {!isCollapsed && <span className="font-medium">{item.name}</span>}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className={`p-5 text-center text-xs text-gray-500 border-t border-gray-700 transition-opacity duration-300 ${isCollapsed ? 'opacity-0' : 'opacity-100'}`}>
        {!isCollapsed && <p>Versión 0.1.0</p>}
      </div>
    </div>
  );
};

export default Sidebar;