// User & Authentication Types
export interface User {
  id: string;
  username: string;
  email: string;
  full_name: string;
  role: 'admin' | 'manager' | 'employee' | 'sales';
  is_active: boolean;
  created_at: string;
  updated_at: string;
  avatar?: string;
}

export interface AuthTokens {
  access: string;
  refresh: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

// Employee Types
export interface Employee {
  id: number;
  user: User;
  full_name: string;
  email: string;
  phone_number?: string;
  role: 'admin' | 'manager' | 'employee' | 'freelancer';
  salary: number;
  hire_date: string;
  is_active: boolean;
  avatar?: string;
  created_at: string;
  updated_at: string;
}

export interface EmployeeFormData {
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  password?: string;
  phone_number?: string;
  role: string;
  salary: number;
  hire_date: string;
}

// Project Types
export type ProjectStatus = 'planning' | 'in_progress' | 'completed' | 'on_hold' | 'cancelled';

export interface Project {
  id: number;
  name: string;
  description: string;
  client_name: string;
  status: ProjectStatus;
  start_date: string;
  end_date?: string;
  budget: number;
  actual_cost: number;
  package?: Package;
  team_members: Employee[];
  created_by: User;
  created_at: string;
  updated_at: string;
}

export interface ProjectFormData {
  name: string;
  description: string;
  client_name: string;
  status: ProjectStatus;
  start_date: string;
  end_date?: string;
  budget: number;
  package_id?: number;
  team_member_ids?: number[];
}

// Milestone Types
export interface Milestone {
  id: number;
  project: number;
  title: string;
  description: string;
  due_date: string;
  is_completed: boolean;
  completed_date?: string;
  created_at: string;
  updated_at: string;
}

// Package Types
export interface Package {
  id: number;
  name: string;
  description: string;
  price: number;
  duration_days: number;
  features: string[];
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface PackageFormData {
  name: string;
  description: string;
  price: number;
  duration_days: number;
  features: string[];
  is_active: boolean;
}

// Partner Types
export interface Partner {
  id: number;
  name: string;
  contact_person: string;
  email: string;
  phone_number?: string;
  address?: string;
  partnership_type: 'supplier' | 'client' | 'contractor' | 'other';
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface PartnerFormData {
  name: string;
  contact_person: string;
  email: string;
  phone_number?: string;
  address?: string;
  partnership_type: string;
  notes?: string;
}

// Salary Types
export interface SalaryPayment {
  id: number;
  employee: Employee;
  month: string;
  base_salary: number;
  bonus: number;
  deduction: number;
  total_amount: number;
  payment_date?: string;
  status: 'pending' | 'paid' | 'cancelled';
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface SalaryFormData {
  employee_id: number;
  month: string;
  bonus?: number;
  deduction?: number;
  notes?: string;
}

// Finance Types
export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: number;
  type: TransactionType;
  category: string;
  amount: number;
  description: string;
  transaction_date: string;
  project?: Project;
  created_by: User;
  created_at: string;
  updated_at: string;
}

export interface TransactionFormData {
  type: TransactionType;
  category: string;
  amount: number;
  description: string;
  transaction_date: string;
  project_id?: number;
}

// Dashboard Statistics
export interface DashboardStats {
  total_projects: number;
  active_projects: number;
  total_employees: number;
  total_revenue: number;
  total_expenses: number;
  monthly_profit: number;
  pending_salaries: number;
}

// API Response Types
export interface ApiResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export interface ApiError {
  message: string;
  errors?: Record<string, string[]>;
}

// Filter & Pagination Types
export interface PaginationParams {
  page?: number;
  page_size?: number;
}

export interface FilterParams {
  search?: string;
  ordering?: string;
  [key: string]: string | number | boolean | undefined;
}

// Chart Data Types
export interface ChartDataPoint {
  name: string;
  value: number;
  [key: string]: string | number;
}
