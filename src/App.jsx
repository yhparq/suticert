import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Toolbar from './components/Toolbar'; // Importamos el nuevo componente
import HomePage from './pages/HomePage';
import GeneratorPage from './pages/GeneratorPage';
import TemplatesPage from './pages/TemplatesPage';
import HistoryPage from './pages/HistoryPage';
import HelpPage from './pages/HelpPage';

function App() {
  const [activePage, setActivePage] = useState('Inicio');
  const [isSidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  const handleTemplateSelect = (templateObject) => {
    setSelectedTemplate(templateObject);
    setActivePage('Generador'); 
  };

  const renderPage = () => {
    switch (activePage) {
      case 'Inicio':
        return <HomePage />;
      case 'Generador':
        return <GeneratorPage activeTemplate={selectedTemplate} />;
      case 'Plantillas':
        return <TemplatesPage onTemplateSelect={handleTemplateSelect} />;
      case 'Historial':
        return <HistoryPage />;
      case 'Ayuda':
        return <HelpPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      <Sidebar 
        activePage={activePage}
        onMenuClick={setActivePage} 
        isCollapsed={isSidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!isSidebarCollapsed)}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Toolbar pageTitle={activePage} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}

export default App;