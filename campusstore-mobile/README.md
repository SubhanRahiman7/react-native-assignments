# CampusStore

A campus essentials browsing app built with Expo, React Native and TypeScript. Students can browse stationery, snacks, study gear, bottles, room essentials and lab supplies. It is a browsing app only: there is no cart or checkout.

## Run

```bash
npm install
npx expo start
```

Press `a` for an Android emulator, or scan the QR code with Expo Go.

## Navigation flow

```text
Root Stack
├── (tabs)
│   ├── Home ──── tap a category ──► category/[id]
│   └── Explore
└── category/[id] ──── Back ──► Home
```

`category/[id]` shows one of three views:

| Case | View |
| --- | --- |
| Category with products | Two-column product list |
| Valid category with no products | "No products yet" |
| Unknown ID | "Category not found" |

## Folder tree

```text
src/
  app/
    _layout.tsx          Root Stack
    (tabs)/
      _layout.tsx        Native tabs
      index.tsx          Home
      explore.tsx        Explore
    category/
      [id].tsx           Category detail
  components/
    CategoryCard.tsx
    ProductCard.tsx
  constants/
    colors.ts
    photos.ts            Base URL for the photos
  data/
    categories.ts
    products.ts
assets/
  photos/                Product and category photos
```

## TypeScript models

```ts
type Category = {
  id: string;
  name: string;
  image: string;
};

type Product = {
  id: string;
  categoryId: string; // matches Category.id
  name: string;
  price: number;
  quantity: string;
  image: string;
};
```

## Test scenarios

| # | Steps | Expected |
| --- | --- | --- |
| 1 | Open the app | Header, search box and category grid are visible |
| 2 | Type in the search box | "Searching for: ..." and a Clear button appear |
| 3 | Type only spaces | Clear button appears, preview does not |
| 4 | Press Clear | Input, preview and button are reset |
| 5 | Tap each category | Its own title and products open |
| 6 | Press ADD | Alert shows that product's name and "Cart is coming soon." |
| 7 | Open Lab Supplies | "No products yet" |
| 8 | Open `/category/999` | "Category not found" |
| 9 | Press Back | Returns to Home |
| 10 | Switch tabs | Home and Explore both open |

To open an unknown category on an emulator while `npx expo start` is running:

```bash
npx uri-scheme open "exp://127.0.0.1:8081/--/category/999" --android
```

## Screenshots

| Home | Search preview | Products |
| --- | --- | --- |
| <img src="screenshots/home.png" width="220" alt="Home screen"> | <img src="screenshots/search.png" width="220" alt="Search preview"> | <img src="screenshots/products.png" width="220" alt="Two-column product list"> |

| ADD alert | Empty category | Unknown category |
| --- | --- | --- |
| <img src="screenshots/add-alert.png" width="220" alt="ADD alert"> | <img src="screenshots/empty-category.png" width="220" alt="No products yet"> | <img src="screenshots/not-found.png" width="220" alt="Category not found"> |

## Milestones

Each milestone is a git tag.

| Tag | What was added |
| --- | --- |
| `assignment-1` | Static home screen with header, search box and category section |
| `assignment-2` | Controlled search with Clear button and preview, category grid from local data |
| `assignment-3` | Root Stack, tabs and the dynamic `category/[id]` screen |
| `assignment-4` | Typed product data, filtering by category, reusable `ProductCard` |
| `assignment-5` | Two-column `FlatList`, list header, empty state and this README |

## Photo credits

Product and category photos are from [Wikimedia Commons](https://commons.wikimedia.org) and are stored in `assets/photos`. Each file page names the author and the licence terms. Category photos reuse the notebook, cookie, lamp, bottle and basket photos below.

| Item | Photo | Licence |
| --- | --- | --- |
| Ruled Long Notebook | [Moleskine ruled notebook, inside view.jpg](https://commons.wikimedia.org/wiki/File:Moleskine_ruled_notebook,_inside_view.jpg) | CC BY-SA 2.0 |
| Blue Ballpoint Pen | [Blue Ballpoint Pen.jpg](https://commons.wikimedia.org/wiki/File:Blue_Ballpoint_Pen.jpg) | CC BY 3.0 |
| Sticky Notes for Last-Minute Revision | [Post-it.jpg](https://commons.wikimedia.org/wiki/File:Post-it.jpg) | CC BY-SA 3.0 |
| Masala Instant Noodles | [Nanjiecun Beijing Instant Noodles (20200328101953).jpg](https://commons.wikimedia.org/wiki/File:Nanjiecun_Beijing_Instant_Noodles_(20200328101953).jpg) | CC BY-SA 4.0 |
| Choco Chip Cookies | [Choc-Chip-Cookie.jpg](https://commons.wikimedia.org/wiki/File:Choc-Chip-Cookie.jpg) | Public domain |
| Roasted Peanuts | [Roasted Peanuts with shell.jpg](https://commons.wikimedia.org/wiki/File:Roasted_Peanuts_with_shell.jpg) | CC BY-SA 4.0 |
| Dark Chocolate Bar | [Green and Black's dark chocolate bar 2.jpg](https://commons.wikimedia.org/wiki/File:Green_and_Black%27s_dark_chocolate_bar_2.jpg) | CC0 |
| LED Study Lamp | [Battery powered LED desk lamp-7420.jpg](https://commons.wikimedia.org/wiki/File:Battery_powered_LED_desk_lamp-7420.jpg) | CC BY-SA 4.0 |
| Extension Board | [(20241007) APC power strip.jpg](https://commons.wikimedia.org/wiki/File:(20241007)_APC_power_strip.jpg) | CC BY-SA 4.0 |
| Wired Earphones | [Earphones BW 2011-12-10 15-49-08.JPG](https://commons.wikimedia.org/wiki/File:Earphones_BW_2011-12-10_15-49-08.JPG) | CC BY-SA 3.0 |
| Steel Water Bottle | [Metal Water Bottles.jpeg](https://commons.wikimedia.org/wiki/File:Metal_Water_Bottles.jpeg) | CC0 |
| Ceramic Coffee Mug | [Merchandising Coffee mug from band Dead Can Dance with 'DCD' logo.jpeg](https://commons.wikimedia.org/wiki/File:Merchandising_Coffee_mug_from_band_Dead_Can_Dance_with_%27DCD%27_logo.jpeg) | CC BY-SA 4.0 |
| Foldable Laundry Basket | [Clothes in green laundry basket.jpg](https://commons.wikimedia.org/wiki/File:Clothes_in_green_laundry_basket.jpg) | CC BY-SA 4.0 |
| Bathing Soap | [Soap in blue dish.JPG](https://commons.wikimedia.org/wiki/File:Soap_in_blue_dish.JPG) | Public domain |
| Alarm Clock | [Classic alarm clock 20180513.jpg](https://commons.wikimedia.org/wiki/File:Classic_alarm_clock_20180513.jpg) | CC BY-SA 4.0 |
| Lab Supplies (category) | [Glaskolben.jpg](https://commons.wikimedia.org/wiki/File:Glaskolben.jpg) | CC BY-SA 3.0 |
