import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="container text-center my-5 py-5" dir="rtl">
      <h1 className="display-4 fw-bold mb-3 text-dark">
        اكتشف قصصاً ومقالات مذهلة
      </h1>
      <p className="lead text-secondary mb-4">
        اقرأ أحدث المقالات عن التصوير الفوتوغرافي وتقنيات الكاميرات والعدسات
      </p>

      {/* الزرار هنا مربوط بصفحة الـ blog */}
      <Link to="/blog" className="btn btn-primary btn-lg px-4 gap-3">
        Explore Blogs (استكشف المدونة)
      </Link>
    </div>
  );
}
