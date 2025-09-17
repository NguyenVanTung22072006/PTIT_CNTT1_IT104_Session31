import { useEffect, useState } from "react";
import axios from "axios";

interface Post {
  id: number;
  title: string;
  image: string;
  createdAt: string;
  status: string;
}

export default function App() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [showForm, setShowForm] = useState<boolean>(false);

  const [title, setTitle] = useState<string>("");
  const [image, setImage] = useState<string>("");
  const [content, setContent] = useState<string>("");

  useEffect(() => {
    axios
      .get<Post[]>("http://localhost:3001/posts")
      .then((res) => setPosts(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id: number) => {
    await axios.delete(`http://localhost:3001/posts/${id}`);
    setPosts(posts.filter((p) => p.id !== id));
  };

  const handleAddPost = async () => {
    if (!title || !image) {
      alert("Vui lòng nhập đầy đủ thông tin!");
      return;
    }

    const newPost: Omit<Post, "id"> = {
      title,
      image,
      createdAt: new Date().toISOString().split("T")[0],
      status: "Đã xuất bản",
    };

    const res = await axios.post<Post>("http://localhost:3001/posts", newPost);
    setPosts([...posts, res.data]);

    setTitle("");
    setImage("");
    setContent("");
    setShowForm(false);
  };

  if (loading) return <p>Đang tải dữ liệu...</p>;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Quản lý bài viết</h1>
      <button
        onClick={() => setShowForm(true)}
        className="bg-blue-500 text-white px-4 py-2 rounded mb-3"
      >
        Thêm mới bài viết
      </button>

      {/* Bảng bài viết */}
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">STT</th>
            <th className="border p-2">Tiêu đề</th>
            <th className="border p-2">Hình ảnh</th>
            <th className="border p-2">Ngày viết</th>
            <th className="border p-2">Trạng thái</th>
            <th className="border p-2">Chức năng</th>
          </tr>
        </thead>
        <tbody>
          {posts.map((post, index) => (
            <tr key={post.id}>
              <td className="border p-2 text-center">{index + 1}</td>
              <td className="border p-2">{post.title}</td>
              <td className="border p-2 text-center">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-12 h-12 mx-auto rounded-full"
                />
              </td>
              <td className="border p-2 text-center">
                {new Date(post.createdAt).toLocaleDateString("vi-VN")}
              </td>
              <td className="border p-2 text-green-600 font-semibold text-center">
                {post.status}
              </td>
              <td className="border p-2 text-center space-x-2">
                <button className="bg-yellow-400 text-white px-2 py-1 rounded">
                  Chặn
                </button>
                <button className="bg-orange-500 text-white px-2 py-1 rounded">
                  Sửa
                </button>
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

      {/* Modal thêm mới bài viết */}
      {showForm && (
        <div className="fixed inset-0 bg-opacity-40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg w-[500px] relative">
            <button
              onClick={() => setShowForm(false)}
              className="absolute top-2 right-2 text-gray-500"
            >
              ✖
            </button>
            <h2 className="text-xl font-bold mb-4">Thêm mới bài viết</h2>

            <label className="block mb-2">Tên bài viết</label>
            <input
              type="text"
              className="w-full border p-2 rounded mb-3"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <label className="block mb-2">Hình ảnh (URL)</label>
            <input
              type="text"
              className="w-full border p-2 rounded mb-3"
              value={image}
              onChange={(e) => setImage(e.target.value)}
            />

            <label className="block mb-2">Nội dung</label>
            <textarea
              className="w-full border p-2 rounded mb-3"
              rows={5}
              value={content}
              onChange={(e) => setContent(e.target.value)}
            ></textarea>

            <div className="flex justify-end space-x-2">
              <button
                onClick={() => {
                  setTitle("");
                  setImage("");
                  setContent("");
                }}
                className="bg-gray-400 text-white px-4 py-2 rounded"
              >
                Làm mới
              </button>
              <button
                onClick={handleAddPost}
                className="bg-blue-500 text-white px-4 py-2 rounded"
              >
                Xuất bản
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
