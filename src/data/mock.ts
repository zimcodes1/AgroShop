import { Product, Stall, StallProduct, Order } from "../types";

export const PRODUCTS: Product[] = [
  // Tomatoes
  { id: 'PROD_TOMATO_PLUM_GRADE1', grupo_base: 'tomato_plum', nome_exibicao: 'Plum Tomato', subclassificacao: 'Grade 1', categoria: 'Vegetables', unidade_medida: 'Basket 50kg', image: 'https://images.unsplash.com/photo-1582284540020-8acbe03f4924?auto=format&fit=crop&q=80&w=800' },
  { id: 'PROD_TOMATO_PLUM_GRADE2', grupo_base: 'tomato_plum', nome_exibicao: 'Plum Tomato', subclassificacao: 'Grade 2', categoria: 'Vegetables', unidade_medida: 'Basket 50kg', image: 'https://images.unsplash.com/photo-1582284540020-8acbe03f4924?auto=format&fit=crop&q=80&w=800' },
  // Plantain
  { id: 'PROD_PLANTAIN_RIPE', grupo_base: 'plantain', nome_exibicao: 'Plantain', subclassificacao: 'Ripe', categoria: 'Fruits', unidade_medida: 'Bunch', image: 'https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&q=80&w=800' },
  { id: 'PROD_PLANTAIN_UNRIPE', grupo_base: 'plantain', nome_exibicao: 'Plantain', subclassificacao: 'Unripe', categoria: 'Fruits', unidade_medida: 'Bunch', image: 'https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&q=80&w=800' },
  // Yam
  { id: 'PROD_YAM_MEDIUM', grupo_base: 'yam', nome_exibicao: 'Yam', subclassificacao: 'Medium', categoria: 'Tubers', unidade_medida: 'Tuber', image: 'https://images.unsplash.com/photo-1604977042946-1eecc30f269e?auto=format&fit=crop&q=80&w=800' },
  { id: 'PROD_YAM_LARGE', grupo_base: 'yam', nome_exibicao: 'Yam', subclassificacao: 'Large', categoria: 'Tubers', unidade_medida: 'Tuber', image: 'https://images.unsplash.com/photo-1604977042946-1eecc30f269e?auto=format&fit=crop&q=80&w=800' },
  // Pepper
  { id: 'PROD_PEPPER_TATASHE', grupo_base: 'red_pepper', nome_exibicao: 'Red Bell Pepper (Tatashe)', subclassificacao: 'Fresh', categoria: 'Vegetables', unidade_medida: 'Bag 25kg', image: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&q=80&w=800' },
  // Cassava
  { id: 'PROD_CASSAVA_FRESH', grupo_base: 'cassava', nome_exibicao: 'Cassava', subclassificacao: 'Fresh', categoria: 'Tubers', unidade_medida: 'Bag 50kg', image: 'https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?auto=format&fit=crop&q=80&w=800' },
  // Mango
  { id: 'PROD_MANGO_JULIE', grupo_base: 'mango', nome_exibicao: 'Mango', subclassificacao: 'Julie', categoria: 'Fruits', unidade_medida: 'Crate 20kg', image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&q=80&w=800' },
  { id: 'PROD_MANGO_PETER', grupo_base: 'mango', nome_exibicao: 'Mango', subclassificacao: 'Peter', categoria: 'Fruits', unidade_medida: 'Crate 20kg', image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&q=80&w=800' },
];

export const STALLS: Stall[] = [
  { id: 's1', name: "Emeka's Farm Produce", ownerId: 'u2', location: 'Pavilion A, Stand 05', rating: 4.8, image: 'https://images.unsplash.com/photo-1533900298318-6b8da08a523e?auto=format&fit=crop&q=80&w=800' },
  { id: 's2', name: "Fatima's Fresh Fruits", ownerId: 'u3', location: 'Pavilion B, Stand 12', rating: 4.5, image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800', isNew: true } as any,
  { id: 's3', name: "Chidi's Greens & Roots", ownerId: 'u4', location: 'Pavilion C, Stand 01', rating: 4.9, image: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&q=80&w=800' },
];

export const STALL_PRODUCTS: StallProduct[] = [
  { id: 'sp1',   stallId: 's1', productId: 'PROD_TOMATO_PLUM_GRADE1', price: 18500, stock: 50, updatedAt: new Date().toISOString() },
  { id: 'sp1_2', stallId: 's1', productId: 'PROD_TOMATO_PLUM_GRADE2', price: 13000, stock: 80, updatedAt: new Date().toISOString() },
  { id: 'sp2',   stallId: 's1', productId: 'PROD_YAM_MEDIUM',         price: 1200,  stock: 120, updatedAt: new Date().toISOString() },
  { id: 'sp2_2', stallId: 's1', productId: 'PROD_YAM_LARGE',          price: 2000,  stock: 60, updatedAt: new Date().toISOString() },
  { id: 'sp2_3', stallId: 's1', productId: 'PROD_CASSAVA_FRESH',      price: 9500,  stock: 40, updatedAt: new Date().toISOString() },
  { id: 'sp3',   stallId: 's2', productId: 'PROD_PLANTAIN_RIPE',      price: 3500,  stock: 100, updatedAt: new Date().toISOString() },
  { id: 'sp3_2', stallId: 's2', productId: 'PROD_PLANTAIN_UNRIPE',    price: 2800,  stock: 90, updatedAt: new Date().toISOString() },
  { id: 'sp4',   stallId: 's2', productId: 'PROD_MANGO_JULIE',        price: 11000, stock: 30, updatedAt: new Date().toISOString() },
  { id: 'sp4_2', stallId: 's2', productId: 'PROD_MANGO_PETER',        price: 9000,  stock: 25, updatedAt: new Date().toISOString() },
  { id: 'sp5',   stallId: 's3', productId: 'PROD_PEPPER_TATASHE',     price: 7500,  stock: 70, updatedAt: new Date().toISOString() },
  { id: 'sp6',   stallId: 's3', productId: 'PROD_CASSAVA_FRESH',      price: 9000,  stock: 50, updatedAt: new Date().toISOString() },
];

export const MOCK_DRIVERS = [
  {
    name: 'Emeka Obi',
    truck: 'Toyota Hilux - ABJ-214-KJ',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200',
    phone: '08099999999',
  },
  {
    name: 'Musa Aliyu',
    truck: 'Keke Napep - LG-881-AA',
    photo: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&q=80&w=200',
    phone: '08088888888',
  },
  {
    name: 'Chukwudi Eze',
    truck: 'Pickup Van - EN-345-BC',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    phone: '08077777777',
  },
  {
    name: 'Yusuf Mohammed',
    truck: 'Honda Truck - KN-102-HJ',
    photo: 'https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?auto=format&fit=crop&q=80&w=200',
    phone: '08066666666',
  },
];

export const MOCK_SELLERS = [
  {
    whatsapp: '08099999999',
    password: '123',
    name: 'Emeka Obi',
    barracaId: 's1',
  },
  {
    whatsapp: '08088888888',
    password: '456',
    name: 'Fatima Bello',
    barracaId: 's2',
  },
  {
    whatsapp: '08077777777',
    password: '789',
    name: 'Chidi Nwosu',
    barracaId: 's3',
  },
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-7821',
    date: '01 Apr 2026',
    total: 55000,
    status: 'shipped',
    driver: MOCK_DRIVERS[0],
    items: [
      { name: 'Plum Tomato', stall: "Emeka's Farm Produce", quantity: '2 Basket 50kg', price: 18500, subclassification: 'Grade 1' },
      { name: 'Plantain', stall: "Fatima's Fresh Fruits", quantity: '5 Bunch', price: 3500, subclassification: 'Ripe' },
    ],
  },
  {
    id: 'ORD-7590',
    date: '28 Mar 2026',
    total: 24000,
    status: 'delivered',
    driver: MOCK_DRIVERS[1],
    items: [
      { name: 'Yam', stall: "Emeka's Farm Produce", quantity: '12 Tuber', price: 2000, subclassification: 'Large' },
    ],
  },
];
