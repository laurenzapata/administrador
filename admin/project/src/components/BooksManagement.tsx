import React, { useState } from 'react';
import { Plus, CreditCard as Edit, Trash2, Eye, EyeOff } from 'lucide-react';
import { Book } from '../types';

interface BooksManagementProps {
  books: Book[];
  onAddBook: (book: Omit<Book, 'id'>) => void;
  onDeleteBook: (id: number) => void;
  onUpdateBook: (id: number, book: Partial<Book>) => void;
}

const BooksManagement: React.FC<BooksManagementProps> = ({
  books,
  onAddBook,
  onDeleteBook,
  onUpdateBook
}) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    genre: '',
    cover: '',
    available: true
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingBook) {
      onUpdateBook(editingBook.id, formData);
      setEditingBook(null);
    } else {
      onAddBook({
        ...formData,
        addedDate: new Date().toISOString().split('T')[0]
      });
    }
    setFormData({ title: '', author: '', genre: '', cover: '', available: true });
    setShowAddForm(false);
  };

  const handleEdit = (book: Book) => {
    setEditingBook(book);
    setFormData({
      title: book.title,
      author: book.author,
      genre: book.genre,
      cover: book.cover || '',
      available: book.available
    });
    setShowAddForm(true);
  };

  const handleDelete = (id: number) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este libro?')) {
      onDeleteBook(id);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Gestión de Libros</h2>
          <p className="text-gray-600">Administra el catálogo de la biblioteca</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-2"
        >
          <Plus size={20} />
          <span>Agregar Libro</span>
        </button>
      </div>

      {/* Add/Edit Form */}
      {showAddForm && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6 border border-gray-100">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">
            {editingBook ? 'Editar Libro' : 'Agregar Nuevo Libro'}
          </h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Título
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Ingrese el título del libro"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Autor
              </label>
              <input
                type="text"
                required
                value={formData.author}
                onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Ingrese el autor del libro"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Género
              </label>
              <input
                type="text"
                required
                value={formData.genre}
                onChange={(e) => setFormData({ ...formData, genre: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Ingrese el género del libro"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                URL de Portada
              </label>
              <input
                type="url"
                value={formData.cover}
                onChange={(e) => setFormData({ ...formData, cover: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="URL de la imagen de portada (opcional)"
              />
            </div>
            <div className="md:col-span-2">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={formData.available}
                  onChange={(e) => setFormData({ ...formData, available: e.target.checked })}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm font-medium text-gray-700">
                  Libro disponible para préstamo
                </span>
              </label>
            </div>
            <div className="md:col-span-2 flex space-x-4">
              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200"
              >
                {editingBook ? 'Actualizar' : 'Agregar'} Libro
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowAddForm(false);
                  setEditingBook(null);
                  setFormData({ title: '', author: '', genre: '', cover: '', available: true });
                }}
                className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400 transition-colors duration-200"
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Books Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {books.map((book) => (
          <div key={book.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-200 border border-gray-100">
            <div className="h-48 bg-gray-200 relative overflow-hidden">
              {book.cover ? (
                <img
                  src={book.cover}
                  alt={book.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-100 to-blue-200">
                  <span className="text-blue-600 text-4xl">📚</span>
                </div>
              )}
              <div className="absolute top-2 right-2">
                <span
                  className={`px-2 py-1 text-xs font-medium rounded-full ${
                    book.available
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }`}
                >
                  {book.available ? 'Disponible' : 'No disponible'}
                </span>
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-gray-800 mb-1 truncate">{book.title}</h3>
              <p className="text-gray-600 text-sm mb-1">por {book.author}</p>
              <p className="text-gray-500 text-xs mb-3">Género: {book.genre}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-400">
                  Agregado: {book.addedDate}
                </span>
                <div className="flex space-x-1">
                  <button
                    onClick={() => handleEdit(book)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200"
                    title="Editar libro"
                  >
                    <Edit size={16} />
                  </button>
                  <button
                    onClick={() => onUpdateBook(book.id, { available: !book.available })}
                    className={`p-2 rounded-lg transition-colors duration-200 ${
                      book.available
                        ? 'text-gray-600 hover:bg-gray-50'
                        : 'text-green-600 hover:bg-green-50'
                    }`}
                    title={book.available ? 'Marcar no disponible' : 'Marcar disponible'}
                  >
                    {book.available ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                  <button
                    onClick={() => handleDelete(book.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
                    title="Eliminar libro"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {books.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📚</div>
          <h3 className="text-xl font-medium text-gray-500 mb-2">
            No hay libros registrados
          </h3>
          <p className="text-gray-400">
            Comienza agregando tu primer libro a la biblioteca
          </p>
        </div>
      )}
    </div>
  );
};

export default BooksManagement;