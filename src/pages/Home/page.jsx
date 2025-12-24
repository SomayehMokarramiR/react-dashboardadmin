import { lazy, Suspense, useEffect, useRef, useState } from "react";

import { BASE_URL } from "@/data/constants";

import SectionTitle from "@/components/common/SectionTitle";
import { useNavigate } from "react-router";
import Summaries from "@/features/Summaries/Summaries";
import DetailsCharts from "@/features/DetailsCharts/DetailsCharts";
// import ProductTable from "@/features/ProductTable/ProductTable";
import QuickOverview from "@/features/QuickOverview/QuickOverview";
const ProductTable = lazy(() => import("@/features/ProductTable/ProductTable"));

const Home = () => {
  const [isRedirecting, setIsRedirecting] = useState(false);
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [paginatedProducts, setPaginatedProducts] = useState([]);
  const [show, setShow] = useState(false);
  const ref = useRef();

  const toggle = () => {
    setIsRedirecting(!isRedirecting);
  };

  const CTAButton = () => {
    const clickHandler = () => {
      toggle();
      setTimeout(() => {
        navigate("/products");
      }, 2000);
    };


  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShow(true);
      }
    });

    observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);


    return (
      <button
        onClick={clickHandler}
        className="primary-bg px-4 py-2 text-sm rounded-md cursor-pointer hover:opacity-90 text-white"
      >
        {isRedirecting ? "در حال انتقال" : "ایجاد محصول"}
      </button>
    );
  };

  const fetchProducts = async () => {
    try {
      const res = await fetch(`${BASE_URL}/api/products`);
      if (res.status === 200) {
        const data = await res.json();
        setProducts(data);
        setPaginatedProducts(data);
      } else {
        console.error("Failed to fetch products");
      }
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <>
      <SectionTitle title="داشبورد" Buttons={<CTAButton />} />
      <Summaries />

      <div className="mt-20 pb-10 space-y-10">
        <DetailsCharts />

        <div ref={ref}>
          {show && (
            <Suspense fallback={<div>در حال بارگذاری جدول محصولات...</div>}>
              <ProductTable
                products={products}
                fetchProducts={fetchProducts}
                setPaginatedProducts={setPaginatedProducts}
                paginatedProducts={paginatedProducts}
              />
            </Suspense>
          )}
        </div>

        <QuickOverview />
      </div>
    </>
  );
};

export default Home;
