import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="container text-center my-5 py-5" dir="rtl">
      <h1 className="display-1 fw-bold text-danger">404</h1>
      <h2 className="mb-4">عذراً! الصفحة التي تبحث عنها غير موجودة.</h2>
      <Link to="/" className="btn btn-primary btn-lg">
        العودة للصفحة الرئيسية
      </Link>
    </div>
  );
}
