import React from 'react';
import { Users, Book, BookOpen, AlertTriangle } from 'lucide-react';
import { DashboardStats } from '../types';

interface DashboardProps {
  stats: DashboardStats;
}

const Dashboard: React.FC<DashboardProps> = ({ stats }) => {
  const cards = [
    {
      title: 'Usuarios Registrados',
      value: stats.totalUsers,
      icon: Users,
      color: 'bg-blue-500',
      textColor: 'text-blue-600'
    },
    {
      title: 'Préstamos Activos',
      value: stats.activeLoans,
      icon: BookOpen,
      color: 'bg-green-500',
      textColor: 'text-green-600'
    },
    {
      title: 'Libros Disponibles',
      value: stats.availableBooks,
      icon: Book,
      color: 'bg-purple-500',
      textColor: 'text-purple-600'
    },
    {
      title: 'Préstamos Vencidos',
      value: stats.overdueLoans,
      icon: AlertTriangle,
      color: 'bg-red-500',
      textColor: 'text-red-600'
    }
  ];

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Panel Principal</h2>
        <p className="text-gray-600">Resumen de la actividad de BIBLIOIECA</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {cards.map((card, index) => {
          const Icon = card.icon;
          return (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-200 border border-gray-100"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">
                    {card.title}
                  </p>
                  <p className={`text-3xl font-bold ${card.textColor}`}>
                    {card.value}
                  </p>
                </div>
                <div className={`p-3 rounded-full ${card.color} bg-opacity-10`}>
                  <Icon className={card.textColor} size={24} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-100">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">
          Actividad Reciente
        </h3>
        <div className="space-y-4">
          <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <p className="text-gray-700">Nuevo usuario registrado: Ana Martínez</p>
            <span className="text-sm text-gray-500 ml-auto">Hace 2 horas</span>
          </div>
          <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <p className="text-gray-700">Libro devuelto: "Cien Años de Soledad"</p>
            <span className="text-sm text-gray-500 ml-auto">Hace 5 horas</span>
          </div>
          <div className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg">
            <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
            <p className="text-gray-700">Nuevo libro agregado: "Rayuela"</p>
            <span className="text-sm text-gray-500 ml-auto">Hace 1 día</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;