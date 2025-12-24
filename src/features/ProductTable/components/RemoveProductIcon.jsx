import { HiOutlineTrash } from "react-icons/hi";
import Modal from "../../../components/common/Modal";

export default function RemoveProductIcon({ handler, product }) {
  const Trigger = () => (
    <button className="cursor-pointer text-xl text-red-500">
      <HiOutlineTrash className="text-xl" />
    </button>
  );
  return (
    <Modal
      title="حذف محصول"
      Trigger={<Trigger />}
      onSubmit={() => handler(product._id)}
    >
      <div className="flex items-center justify-center">
        آیا از حذف محصول
        <kbd className="px-2 py-1 rounded-md bg-red-500/15 font-black! text-red-500">
          {product.title}
        </kbd>
        اطمینان دارید؟
      </div>
    </Modal>
  );
}
