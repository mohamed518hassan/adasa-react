import { useParams, Link } from "react-router-dom";
import blogData from "../../data/adasa-data.json";

export default function BlogDetails() {
  const { id } = useParams();

  // ✅ البحث داخل blogData.posts بدلاً من blogData مباشرة
  const posts = blogData.posts || [];
  const post = posts.find((item) => String(item.id) === String(id));

  if (!post) {
    return (
      <div className="container text-center my-5" dir="rtl">
        <h2>عذراً، المقال غير موجود!</h2>
        <Link to="/blog" className="btn btn-primary mt-3">
          العودة للمدونة
        </Link>
      </div>
    );
  }

  return (
    <div className="container my-5" dir="rtl">
      <Link to="/blog" className="btn btn-outline-secondary mb-4">
        &rarr; العودة للمدونة
      </Link>
      <div className="card shadow-lg">
        <img
          src={post.image}
          className="card-img-top"
          alt={post.title}
          style={{ maxHeight: "400px", objectFit: "cover" }}
        />
        <div className="card-body p-4">
          <span className="badge bg-primary mb-3">{post.category}</span>
          <h1 className="card-title mb-3">{post.title}</h1>
          <p className="text-muted mb-4">
            تاريخ النشر: {post.date || "غير محدد"}
          </p>
          <hr />
          <p className="card-text fs-5 style-content">
            {post.content || post.description || post.shortDescription}
          </p>
        </div>
      </div>
    </div>
  );
}
