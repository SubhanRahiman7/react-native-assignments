export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

// Images: Noto Emoji by Google.
// Lab Supplies (categoryId '6') has no products yet, so it shows the empty state.
export const products: Product[] = [
  {
    id: '101',
    categoryId: '1',
    name: 'Ruled Long Notebook',
    price: 60,
    quantity: '172 pages',
    image: 'https://fonts.gstatic.com/s/e/notoemoji/latest/1f4d3/512.png',
  },
  {
    id: '102',
    categoryId: '1',
    name: 'Smooth Gel Pens',
    price: 50,
    quantity: 'Pack of 5',
    image: 'https://fonts.gstatic.com/s/e/notoemoji/latest/1f58a_fe0f/512.png',
  },
  {
    id: '103',
    categoryId: '1',
    name: 'Sticky Notes for Last-Minute Revision',
    price: 45,
    quantity: '100 sheets',
    image: 'https://fonts.gstatic.com/s/e/notoemoji/latest/1f4cc/512.png',
  },
  {
    id: '201',
    categoryId: '2',
    name: 'Masala Instant Noodles',
    price: 56,
    quantity: 'Pack of 4',
    image: 'https://fonts.gstatic.com/s/e/notoemoji/latest/1f35c/512.png',
  },
  {
    id: '202',
    categoryId: '2',
    name: 'Choco Chip Cookies',
    price: 40,
    quantity: '150 g',
    image: 'https://fonts.gstatic.com/s/e/notoemoji/latest/1f36a/512.png',
  },
  {
    id: '203',
    categoryId: '2',
    name: 'Roasted Peanuts',
    price: 30,
    quantity: '100 g',
    image: 'https://fonts.gstatic.com/s/e/notoemoji/latest/1f95c/512.png',
  },
  {
    id: '204',
    categoryId: '2',
    name: 'Dark Chocolate Bar',
    price: 80,
    quantity: '55 g',
    image: 'https://fonts.gstatic.com/s/e/notoemoji/latest/1f36b/512.png',
  },
  {
    id: '301',
    categoryId: '3',
    name: 'LED Study Lamp',
    price: 499,
    quantity: '1 unit',
    image: 'https://fonts.gstatic.com/s/e/notoemoji/latest/1f4a1/512.png',
  },
  {
    id: '302',
    categoryId: '3',
    name: 'Scientific Calculator',
    price: 650,
    quantity: '1 unit',
    image: 'https://fonts.gstatic.com/s/e/notoemoji/latest/1f9ee/512.png',
  },
  {
    id: '303',
    categoryId: '3',
    name: 'Wired Earphones',
    price: 299,
    quantity: '1 pair',
    image: 'https://fonts.gstatic.com/s/e/notoemoji/latest/1f3a7/512.png',
  },
  {
    id: '401',
    categoryId: '4',
    name: 'Leak-Proof Sipper Bottle',
    price: 249,
    quantity: '750 ml',
    image: 'https://fonts.gstatic.com/s/e/notoemoji/latest/1f964/512.png',
  },
  {
    id: '402',
    categoryId: '4',
    name: 'Ceramic Coffee Mug',
    price: 149,
    quantity: '350 ml',
    image: 'https://fonts.gstatic.com/s/e/notoemoji/latest/2615/512.png',
  },
  {
    id: '501',
    categoryId: '5',
    name: 'Foldable Laundry Basket',
    price: 199,
    quantity: '1 unit',
    image: 'https://fonts.gstatic.com/s/e/notoemoji/latest/1f9fa/512.png',
  },
  {
    id: '502',
    categoryId: '5',
    name: 'Bathing Soap Combo',
    price: 120,
    quantity: 'Pack of 3',
    image: 'https://fonts.gstatic.com/s/e/notoemoji/latest/1f9fc/512.png',
  },
  {
    id: '503',
    categoryId: '5',
    name: 'Alarm Clock',
    price: 220,
    quantity: '1 unit',
    image: 'https://fonts.gstatic.com/s/e/notoemoji/latest/23f0/512.png',
  },
];
