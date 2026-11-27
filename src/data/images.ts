import cafeBrownieIceCream from "@/assets/cafe/real-brownie-ice-cream.webp"
import cafeCappuccino from "@/assets/cafe/real-cappuccino.webp"
import cafeCappuccinoTrio from "@/assets/cafe/real-cappuccino-trio.webp"
import cafeCheesePizza from "@/assets/cafe/real-cheese-pizza.webp"
import cafeHero from "@/assets/cafe/real-hero.webp"
import cafeMojitoLineup from "@/assets/cafe/real-mojito-lineup.webp"
import cafePaneerPizza from "@/assets/cafe/real-paneer-pizza.webp"
import cafePaneerPizzasPrep from "@/assets/cafe/real-paneer-pizzas-prep.webp"
import cafeSalad from "@/assets/cafe/real-salad.webp"
import cafeSandwichCornMushroom from "@/assets/cafe/real-sandwich-2.webp"
import cafeSandwichPaneer from "@/assets/cafe/real-sandwich-1.webp"
import brownie from "@/assets/menu/brownie.webp"
import brownieIceCream from "@/assets/menu/brownie-ice-cream.webp"
import burgerAlooTikki from "@/assets/menu/burger-aloo-tikki.webp"
import burgerCheese from "@/assets/menu/burger-cheese.webp"
import burgerMakhni from "@/assets/menu/burger-makhni.webp"
import burgerMushroom from "@/assets/menu/burger-mushroom.webp"
import burgerPaneer from "@/assets/menu/burger-paneer.webp"
import burgerSpincorn from "@/assets/menu/burger-spincorn.webp"
import burgerVeg from "@/assets/menu/burger-veg.webp"
import cheeseFingers from "@/assets/menu/cheese-fingers.webp"
import chocolava from "@/assets/menu/chocolava.webp"
import chocolavaIceCream from "@/assets/menu/chocolava-ice-cream.webp"
import coffeeBlack from "@/assets/menu/coffee-black.webp"
import coffeeCappuccino from "@/assets/menu/coffee-cappuccino.webp"
import coffeeCaramel from "@/assets/menu/coffee-caramel.webp"
import coffeeHazelnut from "@/assets/menu/coffee-hazelnut.webp"
import coffeeIrish from "@/assets/menu/coffee-irish.webp"
import coffeeLatte from "@/assets/menu/coffee-latte.webp"
import coffeeMocha from "@/assets/menu/coffee-mocha.webp"
import coffeeShot from "@/assets/menu/coffee-shot.webp"
import frappeCaramel from "@/assets/menu/frappe-caramel.webp"
import frappeCoffee from "@/assets/menu/frappe-coffee.webp"
import frappeMocha from "@/assets/menu/frappe-mocha.webp"
import frappeVanilla from "@/assets/menu/frappe-vanilla.webp"
import fries from "@/assets/menu/fries.webp"
import friesCheesy from "@/assets/menu/fries-cheesy.webp"
import friesLemon from "@/assets/menu/fries-lemon.webp"
import friesMasala from "@/assets/menu/fries-masala.webp"
import friesPeri from "@/assets/menu/fries-peri.webp"
import icedCoffee from "@/assets/menu/iced-coffee.webp"
import icedTeaLemon from "@/assets/menu/iced-tea-lemon.webp"
import icedTeaPeach from "@/assets/menu/iced-tea-peach.webp"
import kalaKhatta from "@/assets/menu/kala-khatta.webp"
import mojitoBlue from "@/assets/menu/mojito-blue.webp"
import mojitoBubblegum from "@/assets/menu/mojito-bubblegum.webp"
import mojitoGreenApple from "@/assets/menu/mojito-green-apple.webp"
import mojitoLemon from "@/assets/menu/mojito-lemon.webp"
import mojitoMango from "@/assets/menu/mojito-mango.webp"
import mojitoPeach from "@/assets/menu/mojito-peach.webp"
import mojitoWatermelon from "@/assets/menu/mojito-watermelon.webp"
import pizzaCheeseCorn from "@/assets/menu/pizza-cheese-corn.webp"
import pizzaFarmhouse from "@/assets/menu/pizza-farmhouse.webp"
import pizzaMargherita from "@/assets/menu/pizza-margherita.webp"
import pizzaMushroomCorn from "@/assets/menu/pizza-mushroom-corn.webp"
import pizzaPaneerTikka from "@/assets/menu/pizza-paneer-tikka.webp"
import pizzaParadise from "@/assets/menu/pizza-paradise.webp"
import pizzaSemiParadise from "@/assets/menu/pizza-semi-paradise.webp"
import pizzaTangyPaneer from "@/assets/menu/pizza-tangy-paneer.webp"
import pizzaVeg from "@/assets/menu/pizza-veg.webp"
import saladCorn from "@/assets/menu/salad-corn.webp"
import saladPaneer from "@/assets/menu/salad-paneer.webp"
import saladVeg from "@/assets/menu/salad-veg.webp"
import sandwichAloo from "@/assets/menu/sandwich-aloo.webp"
import sandwichCold from "@/assets/menu/sandwich-cold.webp"
import sandwichGrilled from "@/assets/menu/sandwich-grilled.webp"
import sandwichHub from "@/assets/menu/sandwich-hub.webp"
import sandwichMushroom from "@/assets/menu/sandwich-mushroom.webp"
import sandwichPaneer from "@/assets/menu/sandwich-paneer.webp"
import shakeBlackcurrant from "@/assets/menu/shake-blackcurrant.webp"
import shakeBlueberry from "@/assets/menu/shake-blueberry.webp"
import shakeButterscotch from "@/assets/menu/shake-butterscotch.webp"
import shakeChocolate from "@/assets/menu/shake-chocolate.webp"
import shakeKitkat from "@/assets/menu/shake-kitkat.webp"
import shakeOreo from "@/assets/menu/shake-oreo.webp"
import shakeStrawberry from "@/assets/menu/shake-strawberry.webp"
import shakeVanilla from "@/assets/menu/shake-vanilla.webp"
import springRoll from "@/assets/menu/spring-roll.webp"
import vegFingers from "@/assets/menu/veg-fingers.webp"
import wrapAloo from "@/assets/menu/wrap-aloo.webp"
import wrapPaneer from "@/assets/menu/wrap-paneer.webp"
import wrapVeg from "@/assets/menu/wrap-veg.webp"

export interface ImageAsset {
  /** `cafe`: real photo of the café's own food; `stock`: representative Unsplash photo. */
  origin: "cafe" | "stock"
  src: string
  /** Uploader (café photos) or Unsplash username (stock photos). */
  credit: string
  sourceUrl: string
}

const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/place/The+Pizza+Stone+Cafe/@31.0396266,76.7024749,17z/data=!4m6!3m5!1s0x39055b50f453b313:0xf59fdff5fb3c4f0!8m2!3d31.0396266!4d76.7024749!16s%2Fg%2F11s5gt61qv"

const cafe = (src: string, credit: string): ImageAsset => ({ origin: "cafe", src, credit, sourceUrl: GOOGLE_MAPS_URL })

/**
 * Central registry of food photography.
 * - `cafe-*`: real photos of the café's food from its Google Maps listing (`src/assets/cafe/`).
 * - everything else: representative Unsplash photos (`src/assets/menu/`, Unsplash License).
 * To replace an image, swap the file or update the entry here.
 */
export const images = {
  "cafe-hero": cafe(cafeHero, "Litu Sharma"),
  "cafe-paneer-pizza": cafe(cafePaneerPizza, "Litu Sharma"),
  "cafe-paneer-pizzas-prep": cafe(cafePaneerPizzasPrep, "The Pizza Stone Café"),
  "cafe-cheese-pizza": cafe(cafeCheesePizza, "Hardik Bhargava"),
  "cafe-cappuccino": cafe(cafeCappuccino, "The Pizza Stone Café"),
  "cafe-cappuccino-trio": cafe(cafeCappuccinoTrio, "The Pizza Stone Café"),
  "cafe-brownie-ice-cream": cafe(cafeBrownieIceCream, "Litu Sharma"),
  "cafe-mojito-lineup": cafe(cafeMojitoLineup, "Priyanka Sharma"),
  "cafe-sandwich-paneer": cafe(cafeSandwichPaneer, "saurabh Kaushal"),
  "cafe-sandwich-corn-mushroom": cafe(cafeSandwichCornMushroom, "saurabh Kaushal"),
  "cafe-salad": cafe(cafeSalad, "saurabh Kaushal"),
  "brownie": { origin: "stock", src: brownie, credit: "luemura", sourceUrl: "https://unsplash.com/photos/brown-cookies-on-white-table-S2KGqxh-10E" },
  "brownie-ice-cream": { origin: "stock", src: brownieIceCream, credit: "kaaficlever", sourceUrl: "https://unsplash.com/photos/chocolate-cake-with-white-icing-on-white-ceramic-plate-dKT6Q7q2UKs" },
  "burger-aloo-tikki": { origin: "stock", src: burgerAlooTikki, credit: "countingframez", sourceUrl: "https://unsplash.com/photos/a-burger-with-fries-zJyPd4-DmRk" },
  "burger-cheese": { origin: "stock", src: burgerCheese, credit: "rajasekhar21", sourceUrl: "https://unsplash.com/photos/a-cheeseburger-on-a-wooden-board-VGXrtdLveYo" },
  "burger-makhni": { origin: "stock", src: burgerMakhni, credit: "abhishek_hajare", sourceUrl: "https://unsplash.com/photos/a-chicken-sandwich-with-lettuce-and-tomato-on-a-bun-1CYYWTTLhwU" },
  "burger-mushroom": { origin: "stock", src: burgerMushroom, credit: "frostyfilmsandphoto", sourceUrl: "https://unsplash.com/photos/burger-with-mushrooms-and-french-fries-served-in-basket-njTmmrgpoHE" },
  "burger-paneer": { origin: "stock", src: burgerPaneer, credit: "katemi", sourceUrl: "https://unsplash.com/photos/a-chicken-sandwich-with-lettuce-and-tomato-slices-6z9bxyGAPbQ" },
  "burger-spincorn": { origin: "stock", src: burgerSpincorn, credit: "runningonrealfood", sourceUrl: "https://unsplash.com/photos/shallow-focus-photo-of-hamburger-kPLccIMtS8E" },
  "burger-veg": { origin: "stock", src: burgerVeg, credit: "lefterisk", sourceUrl: "https://unsplash.com/photos/selective-focus-photography-of-burger-on-top-of-table-rbcvIrxw6KA" },
  "cheese-fingers": { origin: "stock", src: cheeseFingers, credit: "shoeibabhn", sourceUrl: "https://unsplash.com/photos/several-breaded-mozzarella-sticks-with-melted-cheese-pTwN-C1w1Vc" },
  "chocolava": { origin: "stock", src: chocolava, credit: "jsfoodphotography", sourceUrl: "https://unsplash.com/photos/oozing-caramel-cake-gHm50qaMaXc" },
  "chocolava-ice-cream": { origin: "stock", src: chocolavaIceCream, credit: "americanheritagechocolate", sourceUrl: "https://unsplash.com/photos/a-white-plate-topped-with-a-piece-of-cake-and-ice-cream-8lPKzLSWNgM" },
  "coffee-black": { origin: "stock", src: coffeeBlack, credit: "indraprojects", sourceUrl: "https://unsplash.com/photos/a-cup-of-coffee-ma90umjzwT4" },
  "coffee-cappuccino": { origin: "stock", src: coffeeCappuccino, credit: "tabithaturnervisuals", sourceUrl: "https://unsplash.com/photos/white-ceramic-cup-with-saucer-on-brown-wooden-table-3n3mPoGko8g" },
  "coffee-caramel": { origin: "stock", src: coffeeCaramel, credit: "ngocan1909", sourceUrl: "https://unsplash.com/photos/clear-glass-cup-with-brown-liquid-MHWbEt0VfEY" },
  "coffee-hazelnut": { origin: "stock", src: coffeeHazelnut, credit: "omerhaktan", sourceUrl: "https://unsplash.com/photos/a-cup-of-hot-chocolate-and-cookies-on-a-red-and-white-checkered-napkin-DjqY068kJHk" },
  "coffee-irish": { origin: "stock", src: coffeeIrish, credit: "matreding", sourceUrl: "https://unsplash.com/photos/a-cappuccino-is-sitting-on-a-wooden-table-7dx1JLmYcTU" },
  "coffee-latte": { origin: "stock", src: coffeeLatte, credit: "billykwok", sourceUrl: "https://unsplash.com/photos/clear-drinking-glass-with-espresso-vfiA7rRtjWo" },
  "coffee-mocha": { origin: "stock", src: coffeeMocha, credit: "bensow", sourceUrl: "https://unsplash.com/photos/creamy-latte-design-on-yellow-coffee-mug-with-saucer-dSZnxGNlP30" },
  "coffee-shot": { origin: "stock", src: coffeeShot, credit: "sizzle_king", sourceUrl: "https://unsplash.com/photos/fresh-espresso-pouring-from-a-coffee-machine-portafilter-YkS-mhaOjLI" },
  "frappe-caramel": { origin: "stock", src: frappeCaramel, credit: "victorrutka", sourceUrl: "https://unsplash.com/photos/a-close-up-of-a-cup-of-food-on-a-table-OSYt_g-EoPE" },
  "frappe-coffee": { origin: "stock", src: frappeCoffee, credit: "kimick", sourceUrl: "https://unsplash.com/photos/a-drink-with-a-straw-in-it-sitting-on-a-table-v1ngQt4Z0cY" },
  "frappe-mocha": { origin: "stock", src: frappeMocha, credit: "kimick", sourceUrl: "https://unsplash.com/photos/a-chocolate-milkshake-sitting-on-top-of-a-wooden-board-avm661AQilQ" },
  "frappe-vanilla": { origin: "stock", src: frappeVanilla, credit: "courtneymcook", sourceUrl: "https://unsplash.com/photos/white-ice-cream-in-clear-plastic-cup-HmHTJg3YZTY" },
  "fries": { origin: "stock", src: fries, credit: "mitchel3uo", sourceUrl: "https://unsplash.com/photos/a-basket-of-french-fries-sitting-on-top-of-a-wooden-table-ChXHveqrb28" },
  "fries-cheesy": { origin: "stock", src: friesCheesy, credit: "ja024", sourceUrl: "https://unsplash.com/photos/a-plate-with-a-hamburger-and-fries-on-it-6fPSFgNBAqs" },
  "fries-lemon": { origin: "stock", src: friesLemon, credit: "fermtz05", sourceUrl: "https://unsplash.com/photos/potato-fries-and-sliced-potato-on-white-ceramic-plate-H2RzlOijhlQ" },
  "fries-masala": { origin: "stock", src: friesMasala, credit: "drunkenchimp", sourceUrl: "https://unsplash.com/photos/a-metal-cup-filled-with-french-fries-on-top-of-a-table-nrnrEUKCyT4" },
  "fries-peri": { origin: "stock", src: friesPeri, credit: "ja024", sourceUrl: "https://unsplash.com/photos/a-plate-of-french-fries-and-a-burger-on-a-table-QjJ-ENu41cw" },
  "iced-coffee": { origin: "stock", src: icedCoffee, credit: "nate_dumlao", sourceUrl: "https://unsplash.com/photos/clear-glass-filled-ice-coffee-vZOZJH_xkUk" },
  "iced-tea-lemon": { origin: "stock", src: icedTeaLemon, credit: "picoftasty", sourceUrl: "https://unsplash.com/photos/clear-drinking-glass-with-tea-kbch-i63YTg" },
  "iced-tea-peach": { origin: "stock", src: icedTeaPeach, credit: "tkhao_khoang", sourceUrl: "https://unsplash.com/photos/a-glass-filled-with-ice-and-fruit-on-top-of-a-table-IvyJqrkq1Zc" },
  "kala-khatta": { origin: "stock", src: kalaKhatta, credit: "mero_dnt", sourceUrl: "https://unsplash.com/photos/purple-and-blue-liquid-filled-glass-cup-cO36bp1F-Cg" },
  "mojito-blue": { origin: "stock", src: mojitoBlue, credit: "timgarifov", sourceUrl: "https://unsplash.com/photos/a-blue-drink-with-a-cherry-and-mint-garnish-DThnwKfCcc8" },
  "mojito-bubblegum": { origin: "stock", src: mojitoBubblegum, credit: "nganduong93", sourceUrl: "https://unsplash.com/photos/a-pink-drink-with-a-lime-wedge-in-it-s7xPiCcclrE" },
  "mojito-green-apple": { origin: "stock", src: mojitoGreenApple, credit: "akramhuseyn", sourceUrl: "https://unsplash.com/photos/a-green-drink-sitting-on-top-of-a-table-CGi9ZxZ3pSo" },
  "mojito-lemon": { origin: "stock", src: mojitoLemon, credit: "hernan_agf", sourceUrl: "https://unsplash.com/photos/a-glass-jar-with-a-plant-inside-WLUnyJib5OU" },
  "mojito-mango": { origin: "stock", src: mojitoMango, credit: "samhojati", sourceUrl: "https://unsplash.com/photos/mango-and-lemon-juice-lw8GflbJwLc" },
  "mojito-peach": { origin: "stock", src: mojitoPeach, credit: "sugercoatit", sourceUrl: "https://unsplash.com/photos/lemon-tea-glass-fpDHg0Sbpyc" },
  "mojito-watermelon": { origin: "stock", src: mojitoWatermelon, credit: "rohollahsaberi", sourceUrl: "https://unsplash.com/photos/two-glasses-of-watermelon-drink-with-a-black-straw-nw7rJ98OBcE" },
  "pizza-cheese-corn": { origin: "stock", src: pizzaCheeseCorn, credit: "omarhakeem", sourceUrl: "https://unsplash.com/photos/a-whole-pizza-with-corn-on-a-wooden-board-iJsGIki8HNU" },
  "pizza-farmhouse": { origin: "stock", src: pizzaFarmhouse, credit: "aminrmzni", sourceUrl: "https://unsplash.com/photos/a-pizza-cut-into-slices-with-vegetables-and-mushrooms-FjyJ5D15j7c" },
  "pizza-margherita": { origin: "stock", src: pizzaMargherita, credit: "lucidistortephoto", sourceUrl: "https://unsplash.com/photos/a-delicious-pizza-with-mozzarella-tomato-sauce-and-fresh-basil-qPorOVdCFzc" },
  "pizza-mushroom-corn": { origin: "stock", src: pizzaMushroomCorn, credit: "raziii1375", sourceUrl: "https://unsplash.com/photos/a-pizza-with-mushrooms-peas-corn-and-peas-on-it-QyyN-XKiGeM" },
  "pizza-paneer-tikka": { origin: "stock", src: pizzaPaneerTikka, credit: "idlunked", sourceUrl: "https://unsplash.com/photos/a-pizza-with-cheese-and-toppings-pxmBc2lDiMU" },
  "pizza-paradise": { origin: "stock", src: pizzaParadise, credit: "pranjallk1995", sourceUrl: "https://unsplash.com/photos/pizza-with-green-bell-pepper-and-green-bell-pepper-BAxltdUdVsc" },
  "pizza-semi-paradise": { origin: "stock", src: pizzaSemiParadise, credit: "imupadhyay", sourceUrl: "https://unsplash.com/photos/cooked-pizza-on-brown-wooden-table-yDKHJxfiWDk" },
  "pizza-tangy-paneer": { origin: "stock", src: pizzaTangyPaneer, credit: "vdphotography", sourceUrl: "https://unsplash.com/photos/pizza-with-green-and-brown-sauce-on-white-ceramic-plate-viyma_vheho" },
  "pizza-veg": { origin: "stock", src: pizzaVeg, credit: "aminrmzni", sourceUrl: "https://unsplash.com/photos/a-pizza-with-tomatoes-and-basil-otZSAyb65_o" },
  "salad-corn": { origin: "stock", src: saladCorn, credit: "sagarclickon", sourceUrl: "https://unsplash.com/photos/a-close-up-of-a-salad-with-peppers-and-corn-W2ycFqUsxvY" },
  "salad-paneer": { origin: "stock", src: saladPaneer, credit: "pwign/collections", sourceUrl: "https://unsplash.com/photos/grill-meat-and-veggies-dish-iJlYqriF-X0" },
  "salad-veg": { origin: "stock", src: saladVeg, credit: "jayworks", sourceUrl: "https://unsplash.com/photos/plate-of-vegetable-salad-r8A-FTlLY3c" },
  "sandwich-aloo": { origin: "stock", src: sandwichAloo, credit: "foodhd_bysachin", sourceUrl: "https://unsplash.com/photos/a-white-plate-topped-with-a-cut-in-half-sandwich-Y3Z1q7w5A0Y" },
  "sandwich-cold": { origin: "stock", src: sandwichCold, credit: "eto_nasyat", sourceUrl: "https://unsplash.com/photos/bread-on-green-and-white-ceramic-plate-hzi8TQy6l18" },
  "sandwich-grilled": { origin: "stock", src: sandwichGrilled, credit: "pixzolo", sourceUrl: "https://unsplash.com/photos/grilled-corn-sandwich-breakfast-plate-BiWb1Y8wpZk" },
  "sandwich-hub": { origin: "stock", src: sandwichHub, credit: "pixzolo", sourceUrl: "https://unsplash.com/photos/burger-sandwich-and-potato-fries-on-brown-wooden-surface-3tL4vtrFqTQ" },
  "sandwich-mushroom": { origin: "stock", src: sandwichMushroom, credit: "jaygajjar", sourceUrl: "https://unsplash.com/photos/brown-bread-on-white-ceramic-plate-a4pnELU87jE" },
  "sandwich-paneer": { origin: "stock", src: sandwichPaneer, credit: "pixzolo", sourceUrl: "https://unsplash.com/photos/bread-with-cheese-fillings-on-white-ceramic-plate-ZB8NK8cB4EE" },
  "shake-blackcurrant": { origin: "stock", src: shakeBlackcurrant, credit: "brandad", sourceUrl: "https://unsplash.com/photos/pink-ice-cream-with-red-and-blue-berries-on-top-h6ccJcVHh20" },
  "shake-blueberry": { origin: "stock", src: shakeBlueberry, credit: "pichara", sourceUrl: "https://unsplash.com/photos/clear-drinking-glass-with-ice-cream-and-black-berries-GPcoF-s6_DI" },
  "shake-butterscotch": { origin: "stock", src: shakeButterscotch, credit: "agumeniuk", sourceUrl: "https://unsplash.com/photos/mug-of-shake-on-black-surface-skWmLMN6vFY" },
  "shake-chocolate": { origin: "stock", src: shakeChocolate, credit: "graceannefully", sourceUrl: "https://unsplash.com/photos/a-chocolate-sundae-with-ice-cream-in-a-tall-glass-7IOqG-fpOY4" },
  "shake-kitkat": { origin: "stock", src: shakeKitkat, credit: "jerrografie", sourceUrl: "https://unsplash.com/photos/a-chocolate-milkshake-with-whipped-cream-and-toppings-0v13eaeVrW8" },
  "shake-oreo": { origin: "stock", src: shakeOreo, credit: "abhishek_hajare", sourceUrl: "https://unsplash.com/photos/a-glass-of-ice-cream-with-a-cookie-on-top-pYmOaWZAPqI" },
  "shake-strawberry": { origin: "stock", src: shakeStrawberry, credit: "his_and", sourceUrl: "https://unsplash.com/photos/pink-ice-cream-on-white-ceramic-plate-DlhfsnrX2es" },
  "shake-vanilla": { origin: "stock", src: shakeVanilla, credit: "courtneymcook", sourceUrl: "https://unsplash.com/photos/white-ice-cream-in-clear-plastic-cup-HmHTJg3YZTY" },
  "spring-roll": { origin: "stock", src: springRoll, credit: "budi_puspa_wijaya", sourceUrl: "https://unsplash.com/photos/a-plate-that-has-some-food-on-it-1ugpo9WYPXs" },
  "veg-fingers": { origin: "stock", src: vegFingers, credit: "soloseafood", sourceUrl: "https://unsplash.com/photos/a-platter-of-fried-food-with-a-side-of-dipping-sauces-zEqyCaHg3zk" },
  "wrap-aloo": { origin: "stock", src: wrapAloo, credit: "_uynskypie_", sourceUrl: "https://unsplash.com/photos/a-plate-of-sushi-1HAQ4vKDDAo" },
  "wrap-paneer": { origin: "stock", src: wrapPaneer, credit: "frostyfilmsandphoto", sourceUrl: "https://unsplash.com/photos/brown-bread-on-white-ceramic-plate-kp8vmhqytuM" },
  "wrap-veg": { origin: "stock", src: wrapVeg, credit: "michu_dangquang", sourceUrl: "https://unsplash.com/photos/sliced-food-in-round-white-ceramic-bowl-close-up-photography-7O9lUwmU5mA" },
} satisfies Record<string, ImageAsset>

export type ImageKey = keyof typeof images
