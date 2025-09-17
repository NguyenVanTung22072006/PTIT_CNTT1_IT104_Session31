interface Props {
  onClose: () => void;
  onConfirm: () => void;
}

export default function ConfirmModal({ onClose, onConfirm }: Props) {
  return (
    <div className="fixed inset-100 bg-opacity-40 flex items-center justify-center">
      <div className="bg-gray-200 p-6 rounded-lg w-[400px]">
        <h2 className="text-lg font-bold mb-4">Xác nhận chặn bài viết</h2>
        <p className="mb-4">Bạn có chắc chắn muốn chặn bài viết này không?</p>
        <div className="flex justify-end space-x-2">
          <button
            onClick={onClose}
            className="bg-gray-400 text-white px-4 py-2 rounded"
          >
            Hủy
          </button>
          <button
            onClick={onConfirm}
            className="bg-red-500 text-white px-4 py-2 rounded"
          >
            Chặn
          </button>
        </div>
      </div>
    </div>
  );
}
