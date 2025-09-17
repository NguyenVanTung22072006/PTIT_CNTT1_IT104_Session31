import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import ConfirmModal from "./ConfirmModal";

interface Post {
  id: number;
  title: string;
  image: string;
  createdAt: string;
  status: string;
}

export default function PostList() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [selectedId, setSelectedId] = useState<number | null>(null);

  useEffect(() => {
    axios
      .get<Post[]>("http://localhost:3001/posts")
      .then((res) => setPosts(res.data))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id: number) => {
    await axios.delete(`http://localhost:3001/posts/${id}`);
    setPosts(posts.filter((p) => p.id !== id));
  };

  const handleBlock = async () => {
    if (selectedId) {
      await axios.patch(`http://localhost:3001/posts/${selectedId}`, {
        status: "Đã chặn",
      });
      setPosts(
        posts.map((p) =>
          p.id === selectedId ? { ...p, status: "Đã chặn" } : p
        )
      );
      setShowModal(false);
    }
  };

  if (loading) return <p>Đang tải...</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Danh sách bài viết</h1>
      <input
        type="text"
        placeholder="Tìm kiếm..."
        className="border p-2 mb-3 w-1/3"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2 border">STT</th>
            <th className="p-2 border">Tiêu đề</th>
            <th className="p-2 border">Hình ảnh</th>
            <th className="p-2 border">Ngày viết</th>
            <th className="p-2 border">Trạng thái</th>
            <th className="p-2 border">Chức năng</th>
          </tr>
        </thead>
        <tbody>
          {posts
            .filter((p) =>
              p.title.toLowerCase().includes(search.toLowerCase())
            )
            .map((post, index) => (
              <tr key={post.id}>
                <td className="p-2 border text-center">{index + 1}</td>
                <td className="p-2 border">{post.title}</td>
                <td className="p-2 border text-center">
                  <img src={post.image} alt={post.title} className="w-12 h-12 mx-auto" />
                </td>
                <td className="p-2 border text-center">
                  {new Date(post.createdAt).toLocaleDateString("vi-VN")}
                </td>
                <td className="p-2 border text-center">{post.status}</td>
                <td className="p-2 border text-center space-x-2">
                  <button
                    className="bg-yellow-500 text-white px-2 py-1 rounded"
                    onClick={() => {
                      setSelectedId(post.id);
                      setShowModal(true);
                    }}
                  >
                    Chặn
                  </button>
                  <Link
                    to={`/edit/${post.id}`}
                    className="bg-blue-500 text-white px-2 py-1 rounded"
                  >
                    Sửa
                  </Link>
                  <button
                    onClick={() => handleDelete(post.id)}
                    className="bg-red-500 text-white px-2 py-1 rounded"
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>

      {showModal && (
        <ConfirmModal
          onClose={() => setShowModal(false)}
          onConfirm={handleBlock}
        />
      )}
    </div>
  );
}
