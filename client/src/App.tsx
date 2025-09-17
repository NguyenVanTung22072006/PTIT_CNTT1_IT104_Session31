import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import PostList from "./component/PostList";
import AddPost from "./component/AddPost";
import EditPost from "./component/EditPost";

export default function App() {
  return (
    <Router>
      <div className="p-4">
        <nav className="mb-4 space-x-4">
          <Link to="/" className="text-blue-500">Danh sách</Link>
          <Link to="/add" className="text-blue-500">Thêm bài viết</Link>
        </nav>
        <Routes>
          <Route path="/" element={<PostList />} />
          <Route path="/add" element={<AddPost />} />
          <Route path="/edit/:id" element={<EditPost />} />
        </Routes>
      </div>
    </Router>
  );
}
