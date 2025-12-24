import { BiEdit } from "react-icons/bi";
import Modal from "../../../components/common/Modal";
import { useState } from "react";

const EditProductIcon = ({ product, handler }) => {
  const [formData, setFormData] = useState({
    title: product.title || "",
    price: product.price || 0,
    entity: product.entity || 0,
    isPublished: product.isPublished || false,
    description: product.description || "",
  });

  const Trigger = () => (
    <button className="cursor-pointer text-xl text-green-500">
      <BiEdit className="text-xl" />
    </button>
  );

  // تغییر مقدار هر فیلد
  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // ارسال فرم
  const handleSubmit = () => {
    handler(product._id, formData);
  };

  return (
    <Modal
      title="تغییر جزئیات محصول"
      Trigger={<Trigger />}
      onSubmit={handleSubmit}
    >
      <>
        <div>
          <label className="text-xs select-none text-neutral-500">
            عنوان محصول :
          </label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => handleChange("title", e.target.value)}
            className="block mt-2 px-3 rounded-md bg-gradient-to-t from-zinc-100/70 shadow placeholder:text-sm h-10 border outline-none primary-border-color w-full"
          />
        </div>
        <div>
          <label className="text-xs select-none text-neutral-500">
            قیمت محصول :
          </label>
          <input
            type="number"
            value={formData.price}
            onChange={(e) => handleChange("price", Number(e.target.value))}
            className="block mt-2 px-3 rounded-md bg-gradient-to-t from-zinc-100/70 shadow placeholder:text-sm h-10 border outline-none primary-border-color w-full"
          />
        </div>
        <div>
          <label className="text-xs select-none text-neutral-500">
            موجودیت :
          </label>
          <input
            type="number"
            value={formData.entity}
            onChange={(e) => handleChange("entity", Number(e.target.value))}
            className="block mt-2 px-3 rounded-md bg-gradient-to-t from-zinc-100/70 shadow placeholder:text-sm h-10 border outline-none primary-border-color w-full"
          />
        </div>
        <div>
          <label className="text-xs select-none text-neutral-500">
            عمومی /خصوصی :
          </label>
          <select
            value={formData.isPublished ? "true" : "false"}
            onChange={(e) =>
              handleChange("isPublished", e.target.value === "true")
            }
            className="block mt-2 px-3 rounded-md bg-gradient-to-t from-zinc-100/70 shadow placeholder:text-sm h-10 border outline-none primary-border-color w-full"
          >
            <option value="true">منتشر شده</option>
            <option value="false">منتشر نشده</option>
          </select>
        </div>
        <div>
          <label className="text-xs select-none text-neutral-500">
            توضیحات:
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => handleChange("description", e.target.value)}
            className="block mt-2 px-3 rounded-md bg-gradient-to-t from-zinc-100/70 shadow placeholder:text-sm h-20 border outline-none primary-border-color w-full"
          />
        </div>
      </>
    </Modal>
  );
};
export default EditProductIcon;
