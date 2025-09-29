import React from 'react';
import { Calendar, Book, User, CheckCircle, Clock, AlertTriangle } from 'lucide-react';
import { Loan } from '../types';

interface LoansManagementProps {
  loans: Loan[];
  onUpdateLoan: (id: number, loan: Partial<Loan>) => void;
}

const LoansManagement: React.FC<LoansManagementProps> = ({ loans, onUpdateLoan }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const isOverdue = (returnDate: string, returned: boolean) => {
    if (returned) return false;
    const today = new Date();
    const dueDate = new Date(returnDate);
    return today > dueDate;
  };

  const getDaysUntilDue = (returnDate: string) => {
    const today = new Date();
    const dueDate = new Date(returnDate);
    const diffTime = dueDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const handleMarkReturned = (loanId: number) => {
    if (window.confirm('¿Confirmar la devolución de este libro?')) {
      onUpdateLoan(loanId, { returned: true });
    }
  };

  const getStatusBadge = (loan: Loan) => {
    if (loan.returned) {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
          <CheckCircle size={12} className="mr-1" />
          Devuelto
        </span>
      );
    }

    if (isOverdue(loan.returnDate, loan.returned)) {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
          <AlertTriangle size={12} className="mr-1" />
          Vencido
        </span>
      );
    }

    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
        <Clock size={12} className="mr-1" />
        Activo
      </span>
    );
  };

  const activeLoans = loans.filter(loan => !loan.returned);
  const returnedLoans = loans.filter(loan => loan.returned);
  const overdueLoans = loans.filter(loan => !loan.returned && isOverdue(loan.returnDate, loan.returned));

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Gestión de Préstamos</h2>
        <p className="text-gray-600">Administra los préstamos de libros de la biblioteca</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{loans.length}</div>
            <div className="text-sm text-gray-500">Total Préstamos</div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-600">{activeLoans.length}</div>
            <div className="text-sm text-gray-500">Préstamos Activos</div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{returnedLoans.length}</div>
            <div className="text-sm text-gray-500">Libros Devueltos</div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
          <div className="text-center">
            <div className="text-2xl font-bold text-red-600">{overdueLoans.length}</div>
            <div className="text-sm text-gray-500">Préstamos Vencidos</div>
          </div>
        </div>
      </div>

      {/* Loans Table */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-100">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-blue-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-blue-700 uppercase tracking-wider">
                  Usuario
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-blue-700 uppercase tracking-wider">
                  Libro
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-blue-700 uppercase tracking-wider">
                  Fecha Préstamo
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-blue-700 uppercase tracking-wider">
                  Fecha Devolución
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-blue-700 uppercase tracking-wider">
                  Estado
                </th>
                <th className="px-6 py-4 text-right text-xs font-medium text-blue-700 uppercase tracking-wider">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {loans.map((loan) => (
                <tr key={loan.id} className="hover:bg-gray-50 transition-colors duration-200">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-8 w-8">
                        <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                          <User size={16} className="text-blue-600" />
                        </div>
                      </div>
                      <div className="ml-3">
                        <div className="text-sm font-medium text-gray-900">
                          {loan.userName}
                        </div>
                        <div className="text-sm text-gray-500">
                          ID: {loan.userId}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <Book size={16} className="text-gray-400 mr-2" />
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {loan.bookTitle}
                        </div>
                        <div className="text-sm text-gray-500">
                          ID: {loan.bookId}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center text-sm text-gray-900">
                      <Calendar size={16} className="text-gray-400 mr-2" />
                      {formatDate(loan.loanDate)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {formatDate(loan.returnDate)}
                      {!loan.returned && (
                        <div className="text-xs text-gray-500">
                          {getDaysUntilDue(loan.returnDate) > 0 
                            ? `${getDaysUntilDue(loan.returnDate)} días restantes`
                            : `${Math.abs(getDaysUntilDue(loan.returnDate))} días vencido`
                          }
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(loan)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    {!loan.returned && (
                      <button
                        onClick={() => handleMarkReturned(loan.id)}
                        className="text-green-600 hover:text-green-900 px-3 py-1 hover:bg-green-50 rounded-lg transition-colors duration-200"
                      >
                        Marcar Devuelto
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {loans.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📖</div>
          <h3 className="text-xl font-medium text-gray-500 mb-2">
            No hay préstamos registrados
          </h3>
          <p className="text-gray-400">
            Los préstamos aparecerán aquí cuando los usuarios tomen libros prestados
          </p>
        </div>
      )}
    </div>
  );
};

export default LoansManagement;