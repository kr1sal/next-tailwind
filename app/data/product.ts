export interface Product {
  id: number;
  image: string;
  title: string;
  description: string;
  price: number;
}

export const products: Product[] = [
  {
    id: 1,
    image: "/images/plate-deep.png",
    title: "тарелка глубокая",
    description: "30 см с высокими бортиками",
    price: 2500,
  },
  {
    id: 2,
    image: "/images/mug.png",
    title: "кружка",
    description: "350 мл для самого вкусного кофе",
    price: 2000,
  },
  {
    id: 3,
    image: "/images/vase.png",
    title: "ваза",
    description: "2 литра для ваших ярких букетов",
    price: 4000,
  },
  {
    id: 4,
    image: "/images/plate-wide.png",
    title: "тарелка объемная",
    description: "блюдце 20 см под разные вкусности",
    price: 3500,
  },
];
