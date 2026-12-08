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
  data/
    categories.ts
    products.ts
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

Images are from [Noto Emoji](https://github.com/googlefonts/noto-emoji) by Google.
