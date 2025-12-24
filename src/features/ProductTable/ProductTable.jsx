import { Link } from "react-router";
import Table from "@/components/common/Table/Table";
import TableHead from "@/components/common/Table/elements/TableHead";
import TableHeadCell from "@/components/common/Table/elements/TableHeadCell";
import TableBody from "@/components/common/Table/elements/TableBody";
import TableRow from "@/components/common/Table/elements/TableRow";
import { MdOpenInNew } from "react-icons/md";
// import { products, productsTableHeadRow } from "../../data/products";
import { productsTableHeadRow } from "@/data/products";
import TableCell from "@/components/common/Table/elements/TableCell";
import clsx from "clsx";
import RemoveProductIcon from "./components/RemoveProductIcon";
import ChangeVisibilityIcon from "./components/ChangeVisibilityIcon";
import EditProductIcon from "./components/EditProductIcon";
import { useEffect, useState } from "react";
import { BASE_URL } from "@/data/constants";

const ProductTable = ({
  products,
  setPaginatedProducts,
  paginatedProducts,
  fetchProducts,
}) => {
  const Buttons = () => {
    return (
      <Link
        to={"/products"}
        className="underline hover:text-blue-400 text-blue-500 flex-center gap-1"
      >
        <span>صفحه محصولات</span>
        <MdOpenInNew />
      </Link>
    );
  };

  // const removeProduct = (id) => {
  //   const newProducts = products.filter((product) => product._id !== id);
  //   setProducts(newProducts);
  // };

  // const changeProductVisibility = (id) => {
  //   const newProducts = products.map((product) => {
  //     return product._id === id
  //       ? { ...product, isPublished: !product.isPublished }
  //       : { ...product };
  //   });

  //   setProducts(newProducts);
  // };

  useEffect(() => {
    fetchProducts();
  }, []);

  const removeProduct = async (id) => {
    try {
      const res = await fetch(`${BASE_URL}/api/products/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        await fetchProducts();
      } else {
        console.error("Failed to delete product");
      }
    } catch (err) {
      console.error("Error deleting product:", err);
    }
  };

  const changeProductVisibility = async (id, currentValue) => {
    try {
      const res = await fetch(`${BASE_URL}/api/products/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isPublished: !currentValue }),
      });
      if (res.ok) {
        await fetchProducts();
      } else {
        console.error("Failed to update product visibility");
      }
    } catch (err) {
      console.error("Error updating product visibility:", err);
    }
  };

  const updateProduct = async (id, updatedData) => {
    const res = await fetch(`${BASE_URL}/api/products/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedData),
    });
    if (res.ok) {
      await fetchProducts();
    }
  };
  return (
    <div>
      <Table
        header={{ title: "لیست محصولات", Buttons: Buttons }}
        pagination={{
          items: products,
          setItems: setPaginatedProducts,
          itemsPerPage: 4,
        }}
      >
        <TableHead>
          {productsTableHeadRow.map((row) => (
            <TableHeadCell key={row}>{row}</TableHeadCell>
          ))}
        </TableHead>

        <TableBody>
          {paginatedProducts.map((product) => (
            <TableRow key={product._id}>
              <TableCell>{product?._id?.slice(0, 10)}...</TableCell>
              <TableCell>{product.title}</TableCell>
              <TableCell>
                <p
                  className={clsx(
                    product.isPublished ? "success-badge" : "danger-badge",
                    "badge"
                  )}
                >
                  {product.isPublished ? "عمومی" : "خصوصی"}
                </p>
              </TableCell>
              <TableCell>
                <span>{(product.price ?? 0).toLocaleString("fa-IR")}</span>{" "}
                تومان
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <RemoveProductIcon
                    product={product}
                    handler={() => removeProduct(product._id)}
                  />
                  <ChangeVisibilityIcon
                    product={product}
                    // handler={changeProductVisibility}
                    handler={() =>
                      changeProductVisibility(
                        product?._id,
                        product?.isPublished
                      )
                    }
                  />
                  <EditProductIcon
                    product={product}
                    handler={(id, updatedData) =>
                      updateProduct(id, updatedData)
                    }
                  />
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default ProductTable;
