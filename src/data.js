const products = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=500",
    name: "Apple iPhone 15 Pro Max",
    price: "₹1,59,900",
    discount: "10% OFF",
    ratings: 4.9,
    brand: "Apple"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1598327105666-5b893c51629b?q=80&w=500",
    name: "Apple iPhone 15 Pro",
    price: "₹1,34,900",
    discount: "12% OFF",
    ratings: 4.8,
    brand: "Apple"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1601784551446-20c9e07cd254?q=80&w=500",
    name: "Apple iPhone 15 Plus",
    price: "₹89,900",
    discount: "8% OFF",
    ratings: 4.7,
    brand: "Apple"
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1573938120237-33f59eb6bc3b?q=80&w=500",
    name: "Apple iPhone 15",
    price: "₹79,900",
    discount: "11% OFF",
    ratings: 4.8,
    brand: "Apple"
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1523206489230-c6224d470d0f?q=80&w=500",
    name: "Apple iPhone 14 Pro Max",
    price: "₹1,29,900",
    discount: "15% OFF",
    ratings: 4.7,
    brand: "Apple"
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bb3?q=80&w=500",
    name: "Apple iPhone 14",
    price: "₹69,900",
    discount: "18% OFF",
    ratings: 4.6,
    brand: "Apple"
  },
  {
    id: 7,
    image: "https://images.unsplash.com/photo-1585060544812-6b45742d762f?q=80&w=500",
    name: "Apple iPhone 13",
    price: "₹59,900",
    discount: "20% OFF",
    ratings: 4.5,
    brand: "Apple"
  },
  {
    id: 8,
    image: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?q=80&w=500",
    name: "Samsung Galaxy S24 Ultra",
    price: "₹1,29,999",
    discount: "15% OFF",
    ratings: 4.9,
    brand: "Samsung"
  },
  {
    id: 9,
    image: "https://images.unsplash.com/photo-1556656793-89a48d1d8aa4?q=80&w=500",
    name: "Samsung Galaxy S24+",
    price: "₹99,999",
    discount: "10% OFF",
    ratings: 4.7,
    brand: "Samsung"
  },
  {
    id: 10,
    image: "https://images.unsplash.com/photo-1533228132-48a609f5ac9f?q=80&w=500",
    name: "Samsung Galaxy S24",
    price: "₹79,999",
    discount: "12% OFF",
    ratings: 4.6,
    brand: "Samsung"
  },
  {
    id: 11,
    image: "https://images.unsplash.com/photo-1512054502232-10a0a035d672?q=80&w=500",
    name: "Samsung Galaxy Z Fold 5",
    price: "₹1,54,999",
    discount: "18% OFF",
    ratings: 4.8,
    brand: "Samsung"
  },
  {
    id: 12,
    image: "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?q=80&w=500",
    name: "Samsung Galaxy Z Flip 5",
    price: "₹99,999",
    discount: "20% OFF",
    ratings: 4.5,
    brand: "Samsung"
  },
  {
    id: 13,
    image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?q=80&w=500",
    name: "Samsung Galaxy S23 Ultra",
    price: "₹1,09,999",
    discount: "25% OFF",
    ratings: 4.8,
    brand: "Samsung"
  },
  {
    id: 14,
    image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?q=80&w=500",
    name: "Samsung Galaxy A55",
    price: "₹39,999",
    discount: "10% OFF",
    ratings: 4.3,
    brand: "Samsung"
  },
  {
    id: 15,
    image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?q=80&w=500",
    name: "Samsung Galaxy A54",
    price: "₹35,999",
    discount: "15% OFF",
    ratings: 4.2,
    brand: "Samsung"
  },
  {
    id: 16,
    image: "https://images.unsplash.com/photo-1541560052-5e137f229371?q=80&w=500",
    name: "Google Pixel 8 Pro",
    price: "₹1,06,999",
    discount: "18% OFF",
    ratings: 4.7,
    brand: "Google"
  },
  {
    id: 17,
    image: "https://images.unsplash.com/photo-1537589376225-5405c60a5bd8?q=80&w=500",
    name: "Google Pixel 8",
    price: "₹75,999",
    discount: "20% OFF",
    ratings: 4.6,
    brand: "Google"
  },
  {
    id: 18,
    image: "https://images.unsplash.com/photo-1600087626014-e652e18bbff2?q=80&w=500",
    name: "Google Pixel 8a",
    price: "₹52,999",
    discount: "12% OFF",
    ratings: 4.5,
    brand: "Google"
  },
  {
    id: 19,
    image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?q=80&w=500",
    name: "Google Pixel 7 Pro",
    price: "₹84,999",
    discount: "25% OFF",
    ratings: 4.6,
    brand: "Google"
  },
  {
    id: 20,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=500",
    name: "Google Pixel Fold",
    price: "₹1,49,999",
    discount: "10% OFF",
    ratings: 4.4,
    brand: "Google"
  },
  {
    id: 21,
    image: "https://images.unsplash.com/photo-1598327105666-5b893c51629b?q=80&w=500",
    name: "OnePlus 12",
    price: "₹64,999",
    discount: "10% OFF",
    ratings: 4.8,
    brand: "OnePlus"
  },
  {
    id: 22,
    image: "https://images.unsplash.com/photo-1601784551446-20c9e07cd254?q=80&w=500",
    name: "OnePlus 12R",
    price: "₹39,999",
    discount: "15% OFF",
    ratings: 4.5,
    brand: "OnePlus"
  },
  {
    id: 23,
    image: "https://images.unsplash.com/photo-1573938120237-33f59eb6bc3b?q=80&w=500",
    name: "OnePlus Open",
    price: "₹1,39,999",
    discount: "5% OFF",
    ratings: 4.7,
    brand: "OnePlus"
  },
  {
    id: 24,
    image: "https://images.unsplash.com/photo-1523206489230-c6224d470d0f?q=80&w=500",
    name: "OnePlus 11",
    price: "₹54,999",
    discount: "20% OFF",
    ratings: 4.6,
    brand: "OnePlus"
  },
  {
    id: 25,
    image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bb3?q=80&w=500",
    name: "OnePlus Nord CE 4",
    price: "₹24,999",
    discount: "18% OFF",
    ratings: 4.3,
    brand: "OnePlus"
  },
  {
    id: 26,
    image: "https://images.unsplash.com/photo-1585060544812-6b45742d762f?q=80&w=500",
    name: "Xiaomi 14 Ultra",
    price: "₹99,999",
    discount: "12% OFF",
    ratings: 4.8,
    brand: "Xiaomi"
  },
  {
    id: 27,
    image: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?q=80&w=500",
    name: "Xiaomi 14",
    price: "₹69,999",
    discount: "15% OFF",
    ratings: 4.7,
    brand: "Xiaomi"
  },
  {
    id: 28,
    image: "https://images.unsplash.com/photo-1556656793-89a48d1d8aa4?q=80&w=500",
    name: "Redmi Note 13 Pro+",
    price: "₹31,999",
    discount: "22% OFF",
    ratings: 4.5,
    brand: "Xiaomi"
  },
  {
    id: 29,
    image: "https://images.unsplash.com/photo-1533228132-48a609f5ac9f?q=80&w=500",
    name: "Poco X6 Pro",
    price: "₹26,999",
    discount: "25% OFF",
    ratings: 4.4,
    brand: "Xiaomi"
  },
  {
    id: 30,
    image: "https://images.unsplash.com/photo-1512054502232-10a0a035d672?q=80&w=500",
    name: "Vivo X100 Pro",
    price: "₹89,999",
    discount: "10% OFF",
    ratings: 4.7,
    brand: "Vivo"
  },
  {
    id: 31,
    image: "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?q=80&w=500",
    name: "Vivo V30 Pro",
    price: "₹41,999",
    discount: "15% OFF",
    ratings: 4.5,
    brand: "Vivo"
  },
  {
    id: 32,
    image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?q=80&w=500",
    name: "Oppo Find X7 Ultra",
    price: "₹99,999",
    discount: "18% OFF",
    ratings: 4.8,
    brand: "Oppo"
  },
  {
    id: 33,
    image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?q=80&w=500",
    name: "Oppo Reno 11 Pro",
    price: "₹39,999",
    discount: "20% OFF",
    ratings: 4.4,
    brand: "Oppo"
  },
  {
    id: 34,
    image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?q=80&w=500",
    name: "Realme 12 Pro+",
    price: "₹29,999",
    discount: "15% OFF",
    ratings: 4.5,
    brand: "Realme"
  },
  {
    id: 35,
    image: "https://images.unsplash.com/photo-1541560052-5e137f229371?q=80&w=500",
    name: "Realme GT 5 Pro",
    price: "₹45,999",
    discount: "22% OFF",
    ratings: 4.6,
    brand: "Realme"
  },
  {
    id: 36,
    image: "https://images.unsplash.com/photo-1537589376225-5405c60a5bd8?q=80&w=500",
    name: "Motorola Edge 50 Pro",
    price: "₹35,999",
    discount: "12% OFF",
    ratings: 4.5,
    brand: "Motorola"
  },
  {
    id: 37,
    image: "https://images.unsplash.com/photo-1600087626014-e652e18bbff2?q=80&w=500",
    name: "Motorola Razr 40 Ultra",
    price: "₹79,999",
    discount: "25% OFF",
    ratings: 4.6,
    brand: "Motorola"
  },
  {
    id: 38,
    image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?q=80&w=500",
    name: "Nothing Phone (2)",
    price: "₹44,999",
    discount: "10% OFF",
    ratings: 4.4,
    brand: "Nothing"
  },
  {
    id: 39,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=500",
    name: "Nothing Phone (2a)",
    price: "₹23,999",
    discount: "15% OFF",
    ratings: 4.3,
    brand: "Nothing"
  },
  {
    id: 40,
    image: "https://images.unsplash.com/photo-1598327105666-5b893c51629b?q=80&w=500",
    name: "Asus ROG Phone 8 Pro",
    price: "₹94,999",
    discount: "10% OFF",
    ratings: 4.8,
    brand: "Asus"
  },
  {
    id: 41,
    image: "https://images.unsplash.com/photo-1601784551446-20c9e07cd254?q=80&w=500",
    name: "Asus Zenfone 10",
    price: "₹64,999",
    discount: "20% OFF",
    ratings: 4.6,
    brand: "Asus"
  },
  {
    id: 42,
    image: "https://images.unsplash.com/photo-1573938120237-33f59eb6bc3b?q=80&w=500",
    name: "Sony Xperia 1 V",
    price: "₹1,14,999",
    discount: "15% OFF",
    ratings: 4.7,
    brand: "Sony"
  },
  {
    id: 43,
    image: "https://images.unsplash.com/photo-1523206489230-c6224d470d0f?q=80&w=500",
    name: "Huawei P60 Pro",
    price: "₹89,999",
    discount: "22% OFF",
    ratings: 4.5,
    brand: "Huawei"
  },
  {
    id: 44,
    image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bb3?q=80&w=500",
    name: "Honor Magic 6 Pro",
    price: "₹95,999",
    discount: "18% OFF",
    ratings: 4.6,
    brand: "Honor"
  },
  {
    id: 45,
    image: "https://images.unsplash.com/photo-1585060544812-6b45742d762f?q=80&w=500",
    name: "iQOO 12",
    price: "₹52,999",
    discount: "15% OFF",
    ratings: 4.7,
    brand: "iQOO"
  },
  {
    id: 46,
    image: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?q=80&w=500",
    name: "iQOO Neo 9 Pro",
    price: "₹36,999",
    discount: "20% OFF",
    ratings: 4.5,
    brand: "iQOO"
  },
  {
    id: 47,
    image: "https://images.unsplash.com/photo-1556656793-89a48d1d8aa4?q=80&w=500",
    name: "Xiaomi 13 Pro",
    price: "₹79,999",
    discount: "25% OFF",
    ratings: 4.6,
    brand: "Xiaomi"
  },
  {
    id: 48,
    image: "https://images.unsplash.com/photo-1533228132-48a609f5ac9f?q=80&w=500",
    name: "Apple iPhone 12",
    price: "₹49,900",
    discount: "10% OFF",
    ratings: 4.4,
    brand: "Apple"
  },
  {
    id: 49,
    image: "https://images.unsplash.com/photo-1512054502232-10a0a035d672?q=80&w=500",
    name: "Samsung Galaxy M54",
    price: "₹29,999",
    discount: "12% OFF",
    ratings: 4.2,
    brand: "Samsung"
  },
  {
    id: 50,
    image: "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?q=80&w=500",
    name: "Vivo V29",
    price: "₹32,999",
    discount: "18% OFF",
    ratings: 4.3,
    brand: "Vivo"
  }
];

export default products;