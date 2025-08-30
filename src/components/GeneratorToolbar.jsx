import { FaMousePointer, FaFont, FaTextHeight, FaPalette } from 'react-icons/fa';

const GeneratorToolbar = ({ coordinates, onCoordinatesChange, fontSize, onFontSizeChange, fontFamily, onFontFamilyChange, textColor, onTextColorChange }) => {
  
  const handleXChange = (e) => {
    onCoordinatesChange({ ...coordinates, x: parseInt(e.target.value, 10) || 0 });
  };

  const handleYChange = (e) => {
    onCoordinatesChange({ ...coordinates, y: parseInt(e.target.value, 10) || 0 });
  };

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