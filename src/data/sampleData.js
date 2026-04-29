// =========================================
// SAMPLE DATA — Wijmo Workshop Playground
// =========================================
// Data ini digunakan di semua komponen demo.
// Dibuat terpisah agar mudah diganti / dikembangkan.

// ---------- Employee Data ----------
export const employees = [
  { id: 1,  name: 'Andi Pratama',    dept: 'Engineering',  role: 'Senior Dev',     salary: 15000000, joinDate: '2021-03-15', active: true,  score: 92 },
  { id: 2,  name: 'Budi Santoso',    dept: 'Engineering',  role: 'Frontend Dev',   salary: 11000000, joinDate: '2022-07-01', active: true,  score: 87 },
  { id: 3,  name: 'Citra Dewi',      dept: 'Design',       role: 'UI Designer',    salary: 10500000, joinDate: '2020-11-20', active: true,  score: 95 },
  { id: 4,  name: 'Dani Kurniawan',  dept: 'Marketing',    role: 'Marketing Lead', salary: 13000000, joinDate: '2019-05-10', active: false, score: 78 },
  { id: 5,  name: 'Eka Rahayu',      dept: 'HR',           role: 'HR Manager',     salary: 12000000, joinDate: '2018-02-28', active: true,  score: 88 },
  { id: 6,  name: 'Fajar Nugroho',   dept: 'Engineering',  role: 'Backend Dev',    salary: 13500000, joinDate: '2021-09-01', active: true,  score: 91 },
  { id: 7,  name: 'Gita Lestari',    dept: 'Design',       role: 'Graphic Artist', salary: 9500000,  joinDate: '2023-01-15', active: true,  score: 83 },
  { id: 8,  name: 'Hendra Wijaya',   dept: 'Finance',      role: 'CFO',            salary: 25000000, joinDate: '2017-06-01', active: true,  score: 96 },
  { id: 9,  name: 'Indah Permata',   dept: 'HR',           role: 'Recruiter',      salary: 9000000,  joinDate: '2022-04-11', active: false, score: 74 },
  { id: 10, name: 'Joko Susilo',     dept: 'Marketing',    role: 'SEO Specialist', salary: 10000000, joinDate: '2023-03-01', active: true,  score: 80 },
  { id: 11, name: 'Kartika Sari',    dept: 'Engineering',  role: 'DevOps',         salary: 16000000, joinDate: '2020-08-15', active: true,  score: 93 },
  { id: 12, name: 'Luthfi Hakim',    dept: 'Finance',      role: 'Accountant',     salary: 11500000, joinDate: '2021-12-01', active: true,  score: 85 },
]

// ---------- Departments (for ComboBox) ----------
export const departments = [
  { id: 1, name: 'Engineering' },
  { id: 2, name: 'Design' },
  { id: 3, name: 'Marketing' },
  { id: 4, name: 'HR' },
  { id: 5, name: 'Finance' },
]

// ---------- Roles (for ComboBox) ----------
export const roles = [
  'Senior Dev', 'Frontend Dev', 'Backend Dev', 'DevOps',
  'UI Designer', 'Graphic Artist',
  'Marketing Lead', 'SEO Specialist',
  'HR Manager', 'Recruiter',
  'CFO', 'Accountant',
]

// ---------- Product Data ----------
export const products = [
  { id: 1,  name: 'Laptop Pro X',    category: 'Electronics', price: 15000000, stock: 24, rating: 4.8 },
  { id: 2,  name: 'Wireless Mouse',  category: 'Accessories', price: 350000,   stock: 150, rating: 4.2 },
  { id: 3,  name: 'Mechanical KB',   category: 'Accessories', price: 850000,   stock: 60,  rating: 4.6 },
  { id: 4,  name: 'Monitor 4K',      category: 'Electronics', price: 7500000,  stock: 10,  rating: 4.9 },
  { id: 5,  name: 'USB-C Hub',       category: 'Accessories', price: 450000,   stock: 200, rating: 4.1 },
  { id: 6,  name: 'Desk Chair',      category: 'Furniture',   price: 3500000,  stock: 5,   rating: 4.7 },
  { id: 7,  name: 'Standing Desk',   category: 'Furniture',   price: 6000000,  stock: 3,   rating: 4.5 },
  { id: 8,  name: 'Webcam HD',       category: 'Electronics', price: 950000,   stock: 45,  rating: 4.3 },
]

// ---------- Helper: generate fresh copy ----------
// Selalu kembalikan salinan baru agar state tidak saling mengubah
export const getEmployees  = () => employees.map(e => ({ ...e }))
export const getProducts   = () => products.map(p => ({ ...p }))

// ---------- Format helpers ----------
export const formatCurrency = (val) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val)

export const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })
