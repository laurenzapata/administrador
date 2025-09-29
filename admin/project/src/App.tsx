import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import BooksManagement from './components/BooksManagement';
import UsersManagement from './components/UsersManagement';
import LoansManagement from './components/LoansManagement';
import { mockUsers, mockBooks, mockLoans, mockStats } from './data/mockData';
import { User, Book, Loan } from './types';

function App() {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [books, setBooks] = useState<Book[]>(mockBooks);
  const [loans, setLoans] = useState<Loan[]>(mockLoans);

  // User management functions
  const handleDeleteUser = (id: number) => {
    setUsers(users.filter(user => user.id !== id));
  };

  // Book management functions
  const handleAddBook = (book: Omit<Book, 'id'>) => {
    const newBook = {
      ...book,
      id: Math.max(...books.map(b => b.id)) + 1
    };
    setBooks([...books, newBook]);
  };

  const handleDeleteBook = (id: number) => {
    setBooks(books.filter(book => book.id !== id));
  };

  const handleUpdateBook = (id: number, updates: Partial<Book>) => {
    setBooks(books.map(book => 
      book.id === id ? { ...book, ...updates } : book
    ));
  };

  // Loan management functions
  const handleUpdateLoan = (id: number, updates: Partial<Loan>) => {
    setLoans(loans.map(loan => 
      loan.id === id ? { ...loan, ...updates } : loan
    ));
  };

  // Calculate updated stats
  const stats = {
    totalUsers: users.length,
    activeLoans: loans.filter(loan => !loan.returned).length,
    availableBooks: books.filter(book => book.available).length,
    overdueLoans: loans.filter(loan => {
      if (loan.returned) return false;
      const today = new Date();
      const dueDate = new Date(loan.returnDate);
      return today > dueDate;
    }).length
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Dashboard stats={stats} />;
      case 'books':
        return (
          <BooksManagement
            books={books}
            onAddBook={handleAddBook}
            onDeleteBook={handleDeleteBook}
            onUpdateBook={handleUpdateBook}
          />
        );
      case 'users':
        return (
          <UsersManagement
            users={users}
            onDeleteUser={handleDeleteUser}
          />
        );
      case 'loans':
        return (
          <LoansManagement
            loans={loans}
            onUpdateLoan={handleUpdateLoan}
          />
        );
      default:
        return <Dashboard stats={stats} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
      />
      <main className="flex-1 ml-64 p-8">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;