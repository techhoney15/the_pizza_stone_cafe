import type { AddOnGroup, CategoryId, MenuItem, Price } from "@/types/menu.types"
import type { ImageKey } from "@/data/images"

/**
 * Complete menu of The Pizza Stone Café, transcribed from the printed menu.
 * Names, spellings and prices are kept exactly as printed (prices in ₹).
 */

const one = (amount: number): Price[] => [{ amount }]
const sml = (s: number, m: number, l: number): Price[] => [
  { label: "S", amount: s },
  { label: "M", amount: m },
  { label: "L", amount: l },
]
const frappe = (regular: number, withIceCream: number): Price[] => [
  { label: "Regular", amount: regular },
  { label: "With Ice Cream", amount: withIceCream },
]

type ItemInput = Omit<MenuItem, "id" | "categoryId">

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")

const section = (categoryId: CategoryId, items: ItemInput[]): MenuItem[] =>
  items.map((item) => ({ ...item, categoryId, id: `${categoryId}-${slug(item.name)}` }))

const drink = (name: string, image: ImageKey): ItemInput => ({ name, image, prices: one(90) })

export const menuItems: MenuItem[] = [
  ...section("pizza", [
    { name: "Veg. Pizza", ingredients: ["Onion", "Capsicum", "Tomato"], prices: sml(130, 220, 300), image: "pizza-veg" },
    { name: "Margherita Pizza", ingredients: ["Cheese"], prices: sml(110, 200, 280), image: "cafe-cheese-pizza" },
    { name: "Cheese Corn Pizza", ingredients: ["Cheese", "Corn"], prices: sml(130, 200, 300), image: "pizza-cheese-corn" },
    {
      name: "Paneer Tikka Pizza",
      ingredients: ["Paneer", "Capsicum", "Red Paprika"],
      prices: sml(200, 280, 400),
      image: "cafe-paneer-pizza",
    },
    {
      name: "Veg. Paradise Pizza",
      ingredients: ["Onion", "Capsicum", "Tomato", "Black Olives", "Jalapeno", "Red Paprika", "Mushroom", "Corn"],
      prices: sml(230, 340, 450),
      image: "pizza-paradise",
    },
    {
      name: "Semi Veg. Paradise Pizza",
      ingredients: ["Onion", "Capsicum", "Tomato", "Black Olives", "Corn", "Jalapeno"],
      prices: sml(210, 280, 400),
      image: "pizza-semi-paradise",
    },
    { name: "Mushroom Corn Pizza", ingredients: ["Mushroom", "Corn"], prices: sml(160, 240, 340), image: "pizza-mushroom-corn" },
    {
      name: "Farmhouse Pizza",
      ingredients: ["Onion", "Mushroom", "Corn", "Tomato", "Black Olives", "Jalapeno", "Red Paprika", "Capsicum"],
      prices: sml(240, 370, 480),
      image: "pizza-farmhouse",
    },
    {
      name: "Tangy Paneer Pizza",
      ingredients: ["Onion", "Capsicum", "Red Paprika", "Paneer", "Extra Cheese", "Tangy Sauce"],
      prices: sml(240, 350, 450),
      image: "pizza-tangy-paneer",
    },
  ]),

  ...section("burger", [
    {
      name: "Aloo Tikki",
      prices: one(35),
      image: "burger-aloo-tikki",
      clarification: "Printed simply as “Aloo Tikki” under the Burger heading.",
    },
    { name: "Veg Makhni Burger", prices: one(80), image: "burger-makhni" },
    { name: "Cheese Burger", prices: one(50), image: "burger-cheese" },
    { name: "Veg. Burger", prices: one(50), image: "burger-veg" },
    { name: "Veg. Cheese Burger", prices: one(60), image: "burger-cheese" },
    { name: "Spicy Paneer Burger", prices: one(100), image: "burger-paneer" },
    { name: "Mushroom Burger", prices: one(80), image: "burger-mushroom" },
    { name: "SpinCorn Burger", prices: one(80), image: "burger-spincorn" },
    { name: "Punjabi Masala Burger", prices: one(80), image: "burger-makhni" },
    { name: "Tandoori Paneer Burger", prices: one(90), image: "burger-paneer" },
  ]),

  ...section("sandwich", [
    { name: "Cold Sandwich", prices: one(80), image: "sandwich-cold" },
    { name: "Veg. Delite Sandwich", prices: one(90), image: "sandwich-grilled" },
    { name: "Aloo Tikki Sandwich", prices: one(110), image: "sandwich-aloo" },
    { name: "Paneer Tikka Sandwich", prices: one(120), image: "cafe-sandwich-paneer" },
    { name: "Sweet Corn Mushroom", prices: one(120), image: "cafe-sandwich-corn-mushroom" },
    { name: "Punjabi Masala Sandwich", prices: one(120), image: "sandwich-grilled" },
    { name: "Veggie Patty Sandwich", prices: one(120), image: "sandwich-aloo" },
    { name: "Mushroom Masala", prices: one(120), image: "sandwich-mushroom" },
    {
      name: "Hub Sandwich",
      prices: one(190),
      image: "sandwich-hub",
      clarification: "“Hub Sandwich” is printed as-is; its contents are not described on the menu.",
    },
  ]),

  ...section("wrap", [
    { name: "Aloo Tikki Wrap", prices: one(70), image: "wrap-aloo" },
    { name: "Spinachcorn Wrap", prices: one(80), image: "wrap-veg" },
    { name: "Punjabi Masala Wrap", prices: one(80), image: "wrap-veg" },
    { name: "Veggie Patty Wrap", prices: one(80), image: "wrap-aloo" },
    { name: "Spicy Paneer Wrap", prices: one(120), image: "wrap-paneer" },
    { name: "Veg Makhni Wrap", prices: one(90), image: "wrap-veg" },
    { name: "Tandoori Paneer Wrap", prices: one(100), image: "wrap-paneer" },
    { name: "Tangy Paneer Wrap", prices: one(110), image: "wrap-paneer" },
  ]),

  ...section("snacks", [
    { name: "French Fries", prices: one(80), image: "fries" },
    { name: "Piri Piri French Fries", prices: one(100), image: "fries-peri" },
    { name: "Lemon French Fries", prices: one(90), image: "fries-lemon" },
    { name: "Cheesy French Fries", prices: one(160), image: "fries-cheesy" },
    { name: "Cheesy Finger", portion: "10pc", prices: one(150), image: "cheese-fingers" },
    { name: "Masala Fries", prices: one(100), image: "fries-masala" },
    { name: "Veg Fingers", portion: "8pc", prices: one(150), image: "veg-fingers" },
    { name: "Vegi Spring Roll", portion: "8pc", prices: one(150), image: "spring-roll" },
  ]),

  ...section("salad", [
    { name: "Veg. Delite Salad", prices: one(100), image: "salad-veg" },
    { name: "SpinachCorn Salad", prices: one(120), image: "salad-corn" },
    { name: "Punjabi Masala Salad", prices: one(120), image: "salad-veg" },
    { name: "Veggie Patty Salad", prices: one(120), image: "salad-veg" },
    { name: "Paneer Salad", prices: one(130), image: "salad-paneer" },
    { name: "Aloo Tikki Salad", prices: one(120), image: "salad-veg" },
  ]),

  ...section("hot-coffee", [
    { name: "Cappuccino", prices: one(80), image: "cafe-cappuccino" },
    { name: "Latte", prices: one(100), image: "coffee-latte" },
    { name: "Black Coffee", prices: one(60), image: "coffee-black" },
    { name: "Coffee Shot", portion: "30ml", prices: one(50), image: "coffee-shot" },
    { name: "Choco Cappuccino", prices: one(100), image: "coffee-mocha" },
    { name: "Vanila Cappuccino", prices: one(110), image: "coffee-cappuccino" },
    { name: "Hazelnut Cappuccino", prices: one(110), image: "coffee-hazelnut" },
    { name: "Irish Cream", prices: one(110), image: "coffee-irish" },
    { name: "Caramel Coffee", prices: one(110), image: "coffee-caramel" },
  ]),

  ...section("frappuccino", [
    {
      name: "Iced Coffee",
      prices: [{ label: "Regular", amount: 90 }],
      image: "iced-coffee",
      clarification: "No “With Ice Cream” price is printed for Iced Coffee.",
    },
    { name: "Dark Frappuccino", prices: frappe(100, 120), image: "frappe-mocha" },
    { name: "Latte Frappuccino", prices: frappe(120, 130), image: "frappe-coffee" },
    { name: "Vanilla Frappuccino", prices: frappe(120, 150), image: "frappe-vanilla" },
    { name: "Choco Frappuccino", prices: frappe(120, 150), image: "frappe-mocha" },
    { name: "Hazelnut Frappuccino", prices: frappe(120, 150), image: "frappe-coffee" },
    { name: "Caramel Frappuccino", prices: frappe(120, 150), image: "frappe-caramel" },
    { name: "Irish Frappuccino", prices: frappe(120, 150), image: "frappe-coffee" },
    { name: "Hazelnut Choco Frappuccino", prices: frappe(150, 180), image: "frappe-mocha" },
  ]),

  ...section("mojito", [
    drink("Peach", "mojito-peach"),
    drink("Blue Ocean", "mojito-blue"),
    drink("Green Apple", "mojito-green-apple"),
    drink("Bubblegum", "mojito-bubblegum"),
    drink("Ice Tea Lemon", "iced-tea-lemon"),
    drink("Spicy Lemon", "mojito-lemon"),
    drink("Watermelon", "mojito-watermelon"),
    drink("Spicy Mango", "mojito-mango"),
    drink("Ice Tea Peach", "iced-tea-peach"),
    drink("Kala Khatta", "kala-khatta"),
  ]),

  ...section("shakes", [
    { name: "Oreo", prices: one(100), image: "shake-oreo" },
    { name: "Kit Kat", prices: one(130), image: "shake-kitkat" },
    { name: "Vanilla", prices: one(90), image: "shake-vanilla" },
    { name: "Chocolate", prices: one(120), image: "shake-chocolate" },
    { name: "Strawberry", prices: one(110), image: "shake-strawberry" },
    { name: "Butterscotch", prices: one(110), image: "shake-butterscotch" },
    { name: "Blackcurrent", prices: one(110), image: "shake-blackcurrant" },
    { name: "Blue Berry", prices: one(110), image: "shake-blueberry" },
  ]),

  ...section("chocolava-brownie", [
    { name: "Chocolava", prices: one(60), image: "chocolava" },
    { name: "Chocolava with Ice Cream", prices: one(90), image: "chocolava-ice-cream" },
    { name: "Brownie", prices: one(100), image: "brownie" },
    { name: "Brownie with Ice Cream", prices: one(150), image: "cafe-brownie-ice-cream" },
  ]),
]

export const addOnGroups: AddOnGroup[] = [
  {
    id: "pizza-extra-add-on",
    title: "Extra Add On",
    categoryId: "pizza",
    items: [
      { id: "cheese-topping", name: "Cheese Topping", prices: sml(40, 60, 80) },
      {
        id: "extra-topping",
        name: "Extra Topping",
        prices: [{ amount: 30 }, { amount: 50 }, { amount: 70 }],
      },
    ],
    clarification: "Extra Topping is printed as “30, 50, 70” without size labels.",
  },
  {
    id: "extra",
    title: "Extra",
    items: [
      { id: "extra-paneer-patty", name: "Extra Paneer Patty", prices: one(50) },
      { id: "extra-patty", name: "Extra Patty", detail: "Veg., Punjabi Masala, Spanish Corn", prices: one(30) },
      { id: "extra-aloo-patty", name: "Extra Aloo Patty", detail: "Extra Cheese Slice", prices: one(20) },
    ],
    clarification: "The menu does not state which items these extras apply to.",
  },
]

export const itemsByCategory = (categoryId: CategoryId) =>
  menuItems.filter((item) => item.categoryId === categoryId)

export const addOnsForCategory = (categoryId: CategoryId) =>
  addOnGroups.filter((group) => group.categoryId === categoryId)
