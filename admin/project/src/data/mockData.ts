import { User, Book, Loan, DashboardStats } from '../types';

export const mockUsers: User[] = [
  {
    id: 1,
    email: 'juan.perez@email.com',
    name: 'Juan Pérez',
    joinDate: '2024-01-15'
  },
  {
    id: 2,
    email: 'maria.garcia@email.com',
    name: 'María García',
    joinDate: '2024-01-20'
  },
  {
    id: 3,
    email: 'carlos.rodriguez@email.com',
    name: 'Carlos Rodríguez',
    joinDate: '2024-02-01'
  },
  {
    id: 4,
    email: 'ana.martinez@email.com',
    name: 'Ana Martínez',
    joinDate: '2024-02-10'
  }
];

export const mockBooks: Book[] = [
  {
    id: 1,
    title: 'Cien Años de Soledad',
    author: 'Gabriel García Márquez',
    genre: 'Ficción',
    cover: 'https://images.pexels.com/photos/159711/books-book-pages-read-literature-159711.jpeg?auto=compress&cs=tinysrgb&w=300',
    available: true,
    addedDate: '2024-01-10'
  },
  {
    id: 2,
    title: 'Don Quijote de la Mancha',
    author: 'Miguel de Cervantes',
    genre: 'Clásico',
    cover: 'https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=300',
    available: false,
    addedDate: '2024-01-12'
  },
  {
    id: 3,
    title: 'La Casa de los Espíritus',
    author: 'Isabel Allende',
    genre: 'Ficción',
    cover: 'https://images.pexels.com/photos/694740/pexels-photo-694740.jpeg?auto=compress&cs=tinysrgb&w=300',
    available: true,
    addedDate: '2024-01-15'
  },
  {
    id: 4,
    title: 'Rayuela',
    author: 'Julio Cortázar',
    genre: 'Literatura',
    cover: 'https://images.pexels.com/photos/167964/pexels-photo-167964.jpeg?auto=compress&cs=tinysrgb&w=300',
    available: true,
    addedDate: '2024-01-18'
  }
];

export const mockLoans: Loan[] = [
  {
    id: 1,
    userId: 1,
    bookId: 2,
    loanDate: '2024-02-15',
    returnDate: '2024-03-01',
    returned: false,
    userName: 'Juan Pérez',
    bookTitle: 'Don Quijote de la Mancha'
  },
  {
    id: 2,
    userId: 2,
    bookId: 1,
    loanDate: '2024-02-10',
    returnDate: '2024-02-25',
    returned: true,
    userName: 'María García',
    bookTitle: 'Cien Años de Soledad'
  },
  {
    id: 3,
    userId: 3,
    bookId: 3,
    loanDate: '2024-01-20',
    returnDate: '2024-02-05',
    returned: true,
    userName: 'Carlos Rodríguez',
    bookTitle: 'La Casa de los Espíritus'
  }
];

export const mockStats: DashboardStats = {
  totalUsers: 4,
  activeLoans: 1,
  availableBooks: 3,
  overdueLoans: 0
};