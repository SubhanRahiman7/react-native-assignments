import { PHOTO_BASE_URL } from '@/constants/photos';

export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

// Photos from Wikimedia Commons. Credits are listed in the README.
// Lab Supplies (categoryId '6') has no products yet, so it shows the empty state.
export const products: Product[] = [
  {
    id: '101',
    categoryId: '1',
    name: 'Ruled Long Notebook',
    price: 60,
    quantity: '172 pages',
    image: PHOTO_BASE_URL + 'notebook.jpg',
  },
  {
    id: '102',
    categoryId: '1',
    name: 'Blue Ballpoint Pen',
    price: 20,
    quantity: '1 pen',
    image: PHOTO_BASE_URL + 'pen.jpg',
  },
  {
    id: '103',
    categoryId: '1',
    name: 'Sticky Notes for Last-Minute Revision',
    price: 45,
    quantity: '100 sheets',
    image: PHOTO_BASE_URL + 'sticky-notes.jpg',
  },
  {
    id: '201',
    categoryId: '2',
    name: 'Masala Instant Noodles',
    price: 56,
    quantity: 'Pack of 4',
    image: PHOTO_BASE_URL + 'noodles.jpg',
  },
  {
    id: '202',
    categoryId: '2',
    name: 'Choco Chip Cookies',
    price: 40,
    quantity: '150 g',
    image: PHOTO_BASE_URL + 'cookies.jpg',
  },
  {
    id: '203',
    categoryId: '2',
    name: 'Roasted Peanuts',
    price: 30,
    quantity: '100 g',
    image: PHOTO_BASE_URL + 'peanuts.jpg',
  },
  {
    id: '204',
    categoryId: '2',
    name: 'Dark Chocolate Bar',
    price: 80,
    quantity: '55 g',
    image: PHOTO_BASE_URL + 'chocolate.jpg',
  },
  {
    id: '301',
    categoryId: '3',
    name: 'LED Study Lamp',
    price: 499,
    quantity: '1 unit',
    image: PHOTO_BASE_URL + 'lamp.jpg',
  },
  {
    id: '302',
    categoryId: '3',
    name: 'Extension Board',
    price: 350,
    quantity: '1 unit',
    image: PHOTO_BASE_URL + 'extension-board.jpg',
  },
  {
    id: '303',
    categoryId: '3',
    name: 'Wired Earphones',
    price: 299,
    quantity: '1 pair',
    image: PHOTO_BASE_URL + 'earphones.jpg',
  },
  {
    id: '401',
    categoryId: '4',
    name: 'Steel Water Bottle',
    price: 249,
    quantity: '750 ml',
    image: PHOTO_BASE_URL + 'water-bottle.jpg',
  },
  {
    id: '402',
    categoryId: '4',
    name: 'Ceramic Coffee Mug',
    price: 149,
    quantity: '350 ml',
    image: PHOTO_BASE_URL + 'mug.jpg',
  },
  {
    id: '501',
    categoryId: '5',
    name: 'Foldable Laundry Basket',
    price: 199,
    quantity: '1 unit',
    image: PHOTO_BASE_URL + 'laundry-basket.jpg',
  },
  {
    id: '502',
    categoryId: '5',
    name: 'Bathing Soap',
    price: 40,
    quantity: '100 g',
    image: PHOTO_BASE_URL + 'soap.jpg',
  },
  {
    id: '503',
    categoryId: '5',
    name: 'Alarm Clock',
    price: 220,
    quantity: '1 unit',
    image: PHOTO_BASE_URL + 'alarm-clock.jpg',
  },
];
