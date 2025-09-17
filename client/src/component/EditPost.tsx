import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

export default function EditPost() {
  const { id } = useParams<{ id: string }>();
  const [title, setTitle] = useState("");
  const [image, setImage] = useState("");
  const [content, setContent] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:3001/posts/${id}`).then((res) => {
      setTitle(res.data.title);
      setImage(res.data.image);
      setContent(res.data.content);
    });
  }, [id]);

  const handleUpdate = async () => {
    await axios.put(`http://localhost:3001/posts/${id}`, {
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
      <h1 className="text-xl font-bold mb-4">Cập nhật bài viết</h1>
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
        onClick={handleUpdate}
        className="bg-green-500 text-white px-4 py-2 rounded"
      >
        Cập nhật
      </button>
    </div>
  );
}
