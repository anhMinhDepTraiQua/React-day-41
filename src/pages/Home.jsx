import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  useGetProductsQuery,
  useDeleteProductMutation,
} from "../services/product";
import { openModal } from "../features/product/productSlice";
import ProductModal from "../components/ProductModal";

export default function Home() {
  const dispatch = useDispatch();
  const { isModalOpen } = useSelector((s) => s.product);
  const [page, setPage] = useState(1);
  const limit = 8;

  const { data, isLoading, isFetching, refetch } = useGetProductsQuery({
    page,
    limit,
  });
  const [deleteProduct] = useDeleteProductMutation();
  const products = data?.items || [];
  const pagination = data?.pagination || { total: 0, page: 1, limit };
  const totalPages = Math.max(
    1,
    Math.ceil((pagination.total || products.length) / limit)
  );

  console.log("📊 Home component:", { data, products, pagination });

  async function handleDelete(id) {
    if (!confirm("Bạn có chắc muốn xóa sản phẩm này?")) return;
    try {
      await deleteProduct(id).unwrap();
      refetch();
      alert("Xóa thành công");
    } catch (err) {
      console.error(err);
      alert("Xóa thất bại");
    }
  }

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2>Danh sách sản phẩm</h2>
        <button onClick={() => dispatch(openModal(null))}>Thêm sản phẩm</button>
      </div>

      {isLoading ? (
        <p>Đang tải...</p>
      ) : (
        <>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
              gap: 16,
            }}
          >
            {products.map((p) => (
              <div
                key={p.id}
                style={{
                  border: "1px solid #ddd",
                  padding: 12,
                  borderRadius: 8,
                }}
              >
                <img
                  src={
                    p.image ||
                    p.images?.[0] ||
                    "https://via.placeholder.com/200"
                  }
                  alt={p.name || p.title}
                  style={{
                    width: "100%",
                    height: 140,
                    objectFit: "cover",
                    borderRadius: 6,
                  }}
                />
                <h3 style={{ fontSize: 16 }}>{p.name || p.title}</h3>
                <p style={{ fontWeight: "bold" }}>
                  {p.price ? p.price + " đ" : "—"}
                </p>
                <p style={{ fontSize: 13, color: "#555" }}>
                  {(p.description || p.shortDescription || "").slice(0, 90)}
                  {(p.description || p.shortDescription || "").length > 90
                    ? "..."
                    : ""}
                </p>
                <div style={{ marginTop: 10, display: "flex", gap: 8 }}>
                  <button onClick={() => dispatch(openModal(p))}>Sửa</button>
                  <button onClick={() => handleDelete(p.id)}>Xóa</button>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div style={{ marginTop: 16, display: "flex", gap: 8 }}>
            {Array.from({ length: totalPages }).map((_, i) => {
              const pageNum = i + 1;
              return (
                <button
                  key={pageNum}
                  disabled={pageNum === page}
                  onClick={() => setPage(pageNum)}
                >
                  {pageNum}
                </button>
              );
            })}
          </div>
        </>
      )}

      {isModalOpen && <ProductModal onClose={() => {}} />}
    </div>
  );
}