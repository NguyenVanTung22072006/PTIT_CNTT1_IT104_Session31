import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AddPost() {
  const [title, setTitle] = useState("");
  const [image, setImage] = useState("");
  const [content, setContent] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async () => {
    await axios.post("http://localhost:3001/posts", {
      title,
      image,
      content,
      createdAt: new Date().toISOString().split("T")[0],
      status: "Đã xuất bản",
    });
    navigate("/");
  };

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Thêm bài viết</h1>
      <input
        type="text"
        placeholder="Tiêu đề"
        className="border p-2 mb-3 w-full"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="text"
        placeholder="Hình ảnh (URL)"
        className="border p-2 mb-3 w-full"
        value={image}
        onChange={(e) => setImage(e.target.value)}
      />
      <textarea
        placeholder="Nội dung"
        className="border p-2 mb-3 w-full"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <button
        onClick={handleSubmit}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Xuất bản
      </button>
    </div>
  );
}
