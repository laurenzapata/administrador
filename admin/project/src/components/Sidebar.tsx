import React from 'react';
import { BarChart3, Book, Users, BookOpen, Home } from 'lucide-react';

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeSection, onSectionChange }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Panel Principal', icon: Home },
    { id: 'books', label: 'Gestión de Libros', icon: Book },
    { id: 'users', label: 'Gestión de Usuarios', icon: Users },
    { id: 'loans', label: 'Gestión de Préstamos', icon: BookOpen }
  ];

  return (
    <div className="bg-blue-900 text-white w-64 min-h-screen p-6 fixed left-0 top-0 shadow-lg">
      {/* Logo */}
      <div className="mb-8 text-center border-b border-blue-700 pb-6">
        <div className="flex items-center justify-center mb-2">
          <BarChart3 size={32} className="text-blue-300" />
        </div>
        <h1 className="text-xl font-bold text-blue-100 tracking-wide">BIBLIOIECA</h1>
        <p className="text-blue-300 text-sm mt-1">Sistema de Administración</p>
      </div>

      {/* Menu Items */}
      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onSectionChange(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 text-left ${
                activeSection === item.id
                  ? 'bg-blue-700 text-white shadow-md'
                  : 'text-blue-200 hover:bg-blue-800 hover:text-white'
              }`}
            >
              <Icon size={20} />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="absolute bottom-6 left-6 right-6">
        <div className="bg-blue-800 p-4 rounded-lg">
          <p className="text-blue-200 text-xs text-center">
            © 2024 BIBLIOIECA
          </p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;