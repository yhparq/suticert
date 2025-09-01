import { FaMousePointer, FaFont, FaTextHeight, FaPalette, FaBold, FaItalic, FaUnderline } from 'react-icons/fa';
import { LuCaseUpper, LuCaseLower } from 'react-icons/lu';
import { FiUpload } from 'react-icons/fi';


const GeneratorToolbar = ({
  coordinates, onCoordinatesChange,
  fontSize, onFontSizeChange,
  fontFamily, onFontFamilyChange,
  textColor, onTextColorChange,
  isBold, onBoldChange,
  isItalic, onItalicChange,
  isUnderline, onUnderlineChange,
  textCase, onTextCaseChange,
  onLoadCustomFont
}) => {
  
  const handleXChange = (e) => {
    onCoordinatesChange({ ...coordinates, x: parseInt(e.target.value, 10) || 0 });
  };

  const handleYChange = (e) => {
    onCoordinatesChange({ ...coordinates, y: parseInt(e.target.value, 10) || 0 });
  };

  const ToggleButton = ({ isActive, onClick, children }) => (
    <button
      onClick={onClick}
      className={`p-2 border rounded-md transition-colors ${
        isActive ? 'bg-blue-500 text-white border-blue-500' : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-100'
      }`}
    >
      {children}
    </button>
  );

  return (
    <div className="bg-white p-3 rounded-lg shadow-md mb-6 flex items-center justify-between flex-wrap gap-4">
      {/* Coordenadas */}
      <div className="flex items-center space-x-2">
        <FaMousePointer className="text-gray-600" />
        <label htmlFor="coord-x" className="text-sm font-medium text-gray-700">X:</label>
        <input id="coord-x" type="number" value={coordinates?.x || 0} onChange={handleXChange} className="w-20 p-1 border border-gray-300 rounded-md text-sm" />
        <label htmlFor="coord-y" className="text-sm font-medium text-gray-700">Y:</label>
        <input id="coord-y" type="number" value={coordinates?.y || 0} onChange={handleYChange} className="w-20 p-1 border border-gray-300 rounded-md text-sm" />
      </div>
      <span className="w-px h-8 bg-gray-200 hidden md:block"></span>
      
      {/* Estilos de Fuente */}
      <div className="flex items-center space-x-2">
        <ToggleButton isActive={isBold} onClick={() => onBoldChange(!isBold)}><FaBold /></ToggleButton>
        <ToggleButton isActive={isItalic} onClick={() => onItalicChange(!isItalic)}><FaItalic /></ToggleButton>
        <ToggleButton isActive={isUnderline} onClick={() => onUnderlineChange(!isUnderline)}><FaUnderline /></ToggleButton>
      </div>
      <span className="w-px h-8 bg-gray-200 hidden md:block"></span>

      {/* Transformación de Texto */}
      <div className="flex items-center space-x-2">
        <ToggleButton isActive={textCase === 'uppercase'} onClick={() => onTextCaseChange(textCase === 'uppercase' ? 'normal' : 'uppercase')}><LuCaseUpper /></ToggleButton>
        <ToggleButton isActive={textCase === 'lowercase'} onClick={() => onTextCaseChange(textCase === 'lowercase' ? 'normal' : 'lowercase')}><LuCaseLower /></ToggleButton>
      </div>
      <span className="w-px h-8 bg-gray-200 hidden md:block"></span>

      {/* Tamaño de Fuente */}
      <div className="flex items-center space-x-2">
        <FaTextHeight className="text-gray-600" />
        <label htmlFor="font-size" className="text-sm font-medium text-gray-700">Tamaño:</label>
        <input id="font-size" type="number" value={fontSize} onChange={(e) => onFontSizeChange(parseInt(e.target.value, 10) || 30)} className="w-20 p-1 border border-gray-300 rounded-md text-sm" />
      </div>
      <span className="w-px h-8 bg-gray-200 hidden md:block"></span>
      
      {/* Selector de Fuente */}
      <div className="flex items-center space-x-2">
        <FaFont className="text-gray-600" />
        <label htmlFor="font-family" className="text-sm font-medium text-gray-700">Fuente:</label>
        <select id="font-family" value={fontFamily} onChange={(e) => onFontFamilyChange(e.target.value)} className="p-1 border border-gray-300 rounded-md text-sm">
          <option value="Helvetica">Helvetica</option>
          <option value="Times-Roman">Times New Roman</option>
          <option value="Courier">Courier</option>
        </select>
        <button onClick={onLoadCustomFont} className="p-2 border rounded-md bg-gray-100 hover:bg-gray-200" title="Cargar fuente del sistema">
          <FiUpload />
        </button>
      </div>
      <span className="w-px h-8 bg-gray-200 hidden md:block"></span>
      
      {/* Selector de Color */}
      <div className="flex items-center space-x-2">
        <FaPalette className="text-gray-600" />
        <label htmlFor="text-color" className="text-sm font-medium text-gray-700">Color:</label>
        <input
          id="text-color"
          type="color"
          value={textColor}
          onChange={(e) => onTextColorChange(e.target.value)}
          className="w-8 h-8 p-0 border-none rounded-md cursor-pointer"
        />
      </div>
    </div>
  );
};

export default GeneratorToolbar;