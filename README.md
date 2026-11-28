# The Pizza Stone Café

Website and interactive digital menu for The Pizza Stone Café, built with React 19, TypeScript, Vite, Tailwind CSS v4, shadcn/ui (Base UI), Motion and Lucide React.

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check and build for production
npm run lint
```

## Routes

| Path                    | Page                                                         |
| ----------------------- | ------------------------------------------------------------ |
| `/`                     | Homepage: hero with highlighted menu-category shortcuts, intro, featured items, categories, pizza board, CTA |
| `/menu`                 | Full digital menu with search and category filters           |
| `/menu?category=<id>`   | Menu filtered to a single category, e.g. `?category=pizza`   |

## Menu data (single source of truth)

All menu content comes from the printed menu and lives in typed data files. UI components never hardcode menu content.

```
src/
  types/menu.types.ts   # MenuItem, MenuCategory, Price, AddOnGroup, Diet
  data/menu.ts          # all 90 items + add-on groups (names and prices exactly as printed)
  data/categories.ts    # 11 categories in display order
  data/images.ts        # image registry (file + photographer credit)
  data/site.ts          # phone, taglines, prep time, homepage featured item IDs
```

- **Prices** are in ₹. Multi-price items use labelled prices (`S / M / L` for pizza, `Regular / With Ice Cream` for frappuccinos).
- **Veg / non-veg:** the printed menu has no veg/non-veg marks, so `diet` is left unset. Set `diet: "veg"` or `"non-veg"` on an item and the standard marker appears automatically.
- **Featured items** (`featuredItemIds` in `site.ts`): the menu doesn't mark any best-sellers, so this is a hand-picked set of real menu items. Replace it with your actual best-sellers.

### Items to confirm with the café

These are marked with `clarification` in the data and shown to customers in the item details:

1. **Aloo Tikki (Burger, ₹35):** listed as just "Aloo Tikki" under Burger, without the word "Burger".
2. **Hub Sandwich (₹190):** the menu doesn't say what's in it.
3. **Iced Coffee (Frappuccino):** only one price (₹90). There is no "With Ice Cream" price.
4. **Extra Topping (Pizza add-on):** printed as "30, 50, 70" with no size labels. Probably S/M/L, but that isn't confirmed.
5. **Extra** (Extra Paneer Patty / Extra Patty / Extra Aloo Patty): the menu doesn't say which items these go with. They are shown at the end of the full menu.
6. The **Mojito** section appears on both menu pages with the same items and prices, so it is listed only once.

## Images

Two kinds of photos, registered in `src/data/images.ts` (each entry has an `origin`):

- **Real café photos** (`origin: "cafe"`, files in `src/assets/cafe/`): taken from the café's [Google Maps listing](https://www.google.com/maps/place/The+Pizza+Stone+Cafe/@31.0396266,76.7024749,17z). They show food and drinks only, with no people and no menu cards, and are marked with a "Real photo" badge. They're used for the hero, intro, pizza board, call-to-action, six category banners and these items: Paneer Tikka Pizza, Margherita Pizza, Paneer Tikka Sandwich, Sweet Corn Mushroom, Cappuccino and Brownie with Ice Cream.
  - Some of these were uploaded by customers (Litu Sharma, Priyanka Sharma, saurabh Kaushal, Hardik Bhargava). **Get their permission, or use the café's own shots, before publishing.**
  - The matches for Margherita Pizza (a cheese-only pizza) and the two sandwiches are based on what the photos show. Please confirm them.
- **Representative photos** (`origin: "stock"`, files in `src/assets/menu/`): royalty-free Unsplash photos, 800×800 WebP, chosen to match the item and to contain no people.

To replace an image, put the file in the matching folder and update its entry in `images.ts`. To give an item its own photo, add a new key and point the item's `image` field at it. When the café has photos of more dishes, add them with `cafe(src, credit)`.
