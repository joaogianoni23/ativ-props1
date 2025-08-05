import ProductCard from "../components/productCard/productCard.jsx";
import styles from "./page.module.css";

export default function Home() {
  const product = {
    id: 1,
    title: "Produto 5",
    price: "R$ 100,00",
    description: "Descrição do Produto 1",
    image: "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=300&h=200&fit=crop",
    category: "Categoria 1",
    rating: 4.5,
    reviews: 10
  };

  return (
    <ProductCard
      product={product}
      className={styles.productCard}
      imageSrc={product.image}
      imageAlt={product.title}
      title={product.title}
    />
  );
}