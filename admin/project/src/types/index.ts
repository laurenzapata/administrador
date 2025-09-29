export interface User {
  id: number;
  email: string;
  name: string;
  joinDate: string;
}

export interface Book {
  id: number;
  title: string;
  author: string;
  genre: string;
  cover?: string;
  available: boolean;
  addedDate: string;
}

export interface Loan {
  id: number;
  userId: number;
  bookId: number;
  loanDate: string;
  returnDate: string;
  returned: boolean;
  userName: string;
  bookTitle: string;
}

export interface DashboardStats {
  totalUsers: number;
  activeLoans: number;
  availableBooks: number;
  overdueLoans: number;
}