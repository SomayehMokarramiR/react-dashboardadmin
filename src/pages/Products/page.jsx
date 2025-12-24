import { useContext, useEffect, useState, Activity } from "react";

import { CiGrid41, CiViewTable } from "react-icons/ci";

import { BASE_URL } from "@/data/constants";
import AuthContext from "@/context/auth";
import useToggle from "@/hooks/useToggle";
import SectionTitle from "@/components/common/SectionTitle";
// import { products } from "./../../data/products";
import ProductTableView from "@/features/ProductsView/ProductsTableView";
import ProductsGridView from "@/features/ProductsView/ProductsGridView";
import Modal from "@/components/common/Modal";
import AddProductFields from "@/features/ProductTable/components/AddProductFields";

import withAuth from "../../HOCs/withAuth";

const Products = () => {
  const { user, login, logout } = useContext(AuthContext);
  const [layoutType, setLayoutType] = useState("TABLE"); // or GRID
  const [allProducts, setAllProducts] = useState([]);
  const [paginatedProducts, setPaginatedProducts] = useState([]);
  const [newProduct, setNewProduct] = useState({
    //  _id: crypto.randomUUID(),
    title: "",
    description: "",
    price: 0,
    img: "/images/product-img.png",
    isPublished: false,
    entity: 0,
  });

  const [isOpen, toggle] = useToggle(false);
  const fetchProducts = async () => {
    try {
      const res = await fetch(`${BASE_URL}/api/products`);
      if (res.status === 200) {
        const data = await res.json();
        setAllProducts(data);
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

  const createNewProduct = async (newProduct) => {
    try {
      const res = await fetch(`${BASE_URL}/api/products`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newProduct),
      });

      if (res.ok) {
        await fetchProducts();
        setNewProduct({
          title: "",
          description: "",
          price: 0,
          img: "/images/product-img.png",
          isPublished: false,
          entity: 0,
        });
      } else {
        console.error("Failed to add product");
        console.log(await res.text());
      }
    } catch (err) {
      console.error("Error adding product:", err);
    }
  };

  const toggleLayout = () => {
    const layout = layoutType === "TABLE" ? "GRID" : "TABLE";
    setLayoutType(layout);
  };

  const Buttons = (
    <>
      <button
        onClick={toggleLayout}
        className="text-2xl size-10 flex-center bg-[#ECEFF3] text-[#818898] *:stroke-1 rounded-md hover:bg-[#e1e4e7] active:scale-90 active:bg-[#ECEFF3]  duration-150 transition-all primary-border-color border cursor-pointer shadow"
      >
        {layoutType === "TABLE" ? <CiGrid41 /> : <CiViewTable />}
      </button>

      <div className="min-w-max min-h-max cursor-pointer" onClick={toggle}>
        <button className="primary-bg px-3 py-1.5">ایجاد محصول</button>
      </div>

      {/* <Activity mode={isOpen ? "visible" : "hidden"}> */}
      {isOpen && (
        <Modal
          toggle={toggle}
          title="ایجاد محصول جدید"
          Trigger={
            <button className="primary-bg px-3 py-1.5">ایجاد محصول</button>
          }
          onSubmit={() => createNewProduct(newProduct)}
        >
          <AddProductFields newProduct={newProduct} onChange={setNewProduct} />
        </Modal>
      )}
      {/* </Activity> */}
    </>
  );

  return (
    <>
      <SectionTitle title="لیست محصولات" Buttons={Buttons} />
      <button onClick={() => logout()}>Logout</button>

      <section className="mt-10 w-full! min-w-full!">
        {layoutType === "TABLE" ? (
          <ProductTableView
            products={allProducts}
            paginatedProducts={paginatedProducts}
            setProducts={setPaginatedProducts}
          />
        ) : (
          <ProductsGridView
            products={allProducts}
            paginatedProducts={paginatedProducts}
            setProducts={setPaginatedProducts}
          />
        )}
      </section>
    </>
  );
};

export default Products;
