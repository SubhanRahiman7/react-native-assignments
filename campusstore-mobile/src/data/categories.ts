import { PHOTO_BASE_URL } from '@/constants/photos';

export type Category = {
  id: string;
  name: string;
  image: string;
};

// Photos from Wikimedia Commons. Credits are listed in the README.
export const categories: Category[] = [
  {
    id: '1',
    name: 'Lecture Stationery',
    image: PHOTO_BASE_URL + 'notebook.jpg',
  },
  {
    id: '2',
    name: 'Hostel Snacks',
    image: PHOTO_BASE_URL + 'cookies.jpg',
  },
  {
    id: '3',
    name: 'Study Gear',
    image: PHOTO_BASE_URL + 'lamp.jpg',
  },
  {
    id: '4',
    name: 'Bottles & Mugs',
    image: PHOTO_BASE_URL + 'water-bottle.jpg',
  },
  {
    id: '5',
    name: 'Room Essentials',
    image: PHOTO_BASE_URL + 'laundry-basket.jpg',
  },
  {
    id: '6',
    name: 'Lab Supplies',
    image: PHOTO_BASE_URL + 'lab-flasks.jpg',
  },
];
