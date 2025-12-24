import Table from "@/components/common/Table/Table";
import TableHead from "@/components/common/Table/elements/TableHead";
import TableHeadCell from "@/components/common/Table/elements/TableHeadCell";
import TableBody from "@/components/common/Table/elements/TableBody";
import TableRow from "@/components/common/Table/elements/TableRow";
import TableCell from "@/components/common/Table/elements/TableCell";
import { productsAllTableHeadRow } from "../../data/products";
import clsx from "clsx";
import { useEffect, useState } from "react";

const ProductsTableView = ({ products, setProducts, paginatedProducts }) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  }, []);
  return (
    <Table
      header={{ title: "لیست محصولات" }}
      pagination={{
        itemsPerPage: 4,
        items: products,
        setItems: setProducts,
      }}
      loading={loading}
    >
      <TableHead>
        {productsAllTableHeadRow.map((cell) => (
          <TableHeadCell key={cell}>{cell}</TableHeadCell>
        ))}
      </TableHead>

      <TableBody>
        {paginatedProducts.map((product) => (
          <TableRow key={product._id}>
            <TableCell>{product?._id?.slice(0, 10)}...</TableCell>
            <TableCell>{product?.title}</TableCell>
            <TableCell>
              <img
                src={product?.img}
                alt={product?.title}
                className="w-[100px] rounded-md border primary-border-color"
              />
            </TableCell>
            <TableCell>
              <p
                className={clsx(
                  product.isPublished ? "success-badge" : "danger-badge",
                  "badge"
                )}
              >
                {product?.isPublished ? "عمومی" : "خصوصی"}
              </p>
            </TableCell>

            <TableCell>
              {(product?.price ?? 0).toLocaleString("fa-IR")} تومان
            </TableCell>
            <TableCell className={"mr-4"}>{product.entity}</TableCell>

            <TableCell>عملیات</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default ProductsTableView;
