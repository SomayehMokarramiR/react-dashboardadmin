import { useEffect, useState } from "react";
import SectionTitle from "../../../components/common/SectionTitle";
// import { products } from "../../../data/products";
import OpenInPage from "./OpenInPage";
import ProductCard from "./ProductCard";
import { BASE_URL } from '../../../data/constants';


const LastProducts = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(` ${BASE_URL}/api/products`);
        const data = await res.json();
        //  console.log("Fetched products:", data);
        if (Array.isArray(data)) {
          setProducts(data);
        } else {
          console.error("Unexpected response format:", data);
        }
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="col-span-3">
      <SectionTitle title="آخرین محصولات" />

      <div className="space-y-3 mt-5">
        {products.slice(-3)?.map((product) => (
          <ProductCard key={product._id} {...product} />
        ))}
      </div>

      <OpenInPage itemsLength={products.length} navigateTo="/products" />
    </div>
  );
};

export default LastProducts;
