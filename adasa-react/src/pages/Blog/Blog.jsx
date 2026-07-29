import { useState } from "react";
import { Link } from "react-router-dom";
// استيراد بيانات الـ JSON مباشرة
import blogData from "../../data/adasa-data.json";

export default function Blog() {
  // 1. States للتحكم في الفلترة والبحث والتصفح
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isGridView, setIsGridView] = useState(true); // true = Grid, false = List
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // استخراج التصنيفات المتاحة بشكل ديناميكي بدون تكرار
  const categories = [
    "All",
    ...new Set(blogData.posts.map((item) => item.category)),
  ];
  // 2. تصفية البيانات بناءً على البحث والتصنيف
  // ✅ السطر الجديد (المظبوط):
  const filteredBlogs = blogData.posts.filter((post) => {
    const matchesSearch = post.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // 3. تطبيق الـ Pagination على البيانات المفلترة
  const totalPages = Math.ceil(filteredBlogs.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentBlogs = filteredBlogs.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  // إعادة ضبط الصفحة للحالية عند تغيير الفلتر أو البحث
  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  return (
    <div className="container my-5" dir="rtl">
      <h1 className="text-center mb-4">مدونة عدسة</h1>

      {/* --- شريط البحث والتحكم في العرض --- */}
      <div className="row mb-4 align-items-center">
        {/* مربع البحث */}
        <div className="col-md-6 mb-3 mb-md-0">
          <input
            type="text"
            className="form-control"
            placeholder="ابحث عن تدوينة..."
            value={searchTerm}
            onChange={handleSearchChange}
          />
        </div>

        {/* أزرار تبديل Grid / List */}
        <div className="col-md-6 text-md-end">
          <button
            className={`btn me-2 ${
              isGridView ? "btn-primary" : "btn-outline-primary"
            }`}
            onClick={() => setIsGridView(true)}
          >
            عرض شبكي (Grid)
          </button>
          <button
            className={`btn ${
              !isGridView ? "btn-primary" : "btn-outline-primary"
            }`}
            onClick={() => setIsGridView(false)}
          >
            عرض قائمة (List)
          </button>
        </div>
      </div>

      {/* --- أزرار الفلترة حسب التصنيف (Categories) --- */}
      <div className="d-flex flex-wrap gap-2 mb-4">
        {categories.map((cat, index) => (
          <button
            key={index}
            className={`btn ${
              selectedCategory === cat ? "btn-dark" : "btn-outline-dark"
            }`}
            onClick={() => handleCategoryChange(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* --- عرض الكروت (Grid أو List) --- */}
      {currentBlogs.length === 0 ? (
        <div className="text-center my-5">
          <h4>لا توجد تدوينات تطابق بحثك</h4>
        </div>
      ) : (
        <div className={isGridView ? "row g-4" : "d-flex flex-column gap-3"}>
          {currentBlogs.map((post) => (
            <div key={post.id} className={isGridView ? "col-md-4" : "col-12"}>
              <div className="card h-100 shadow-sm">
                <img
                  src={post.image}
                  className="card-img-top"
                  alt={post.title}
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <div className="card-body d-flex flex-column">
                  <span className="badge bg-secondary mb-2 w-fit">
                    {post.category}
                  </span>
                  <h5 className="card-title">{post.title}</h5>
                  <p className="card-text text-muted flex-grow-1">
                    {post.description || post.shortDescription}
                  </p>
                  <Link
                    to={`/blog/${post.id}`}
                    className="btn btn-outline-primary mt-auto"
                  >
                    اقرأ المزيد
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* --- الـ Pagination (البونص) --- */}
      {totalPages > 1 && (
        <nav className="d-flex justify-content-center mt-5">
          <ul className="pagination">
            <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
              <button
                className="page-link"
                onClick={() => setCurrentPage((prev) => prev - 1)}
              >
                السابق
              </button>
            </li>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
              <li
                key={num}
                className={`page-item ${currentPage === num ? "active" : ""}`}
              >
                <button
                  className="page-link"
                  onClick={() => setCurrentPage(num)}
                >
                  {num}
                </button>
              </li>
            ))}

            <li
              className={`page-item ${
                currentPage === totalPages ? "disabled" : ""
              }`}
            >
              <button
                className="page-link"
                onClick={() => setCurrentPage((prev) => prev + 1)}
              >
                التالي
              </button>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
}
