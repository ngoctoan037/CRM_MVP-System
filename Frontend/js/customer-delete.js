document.addEventListener("click", async function (e) {
  if (!e.target.classList.contains("btn-delete")) return;

  const row = e.target.closest("tr");
  const customerId = row.dataset.id;

  const ok = confirm("Bạn có chắc muốn xóa khách hàng này không?");
  if (!ok) return;

  try {
    const token = localStorage.getItem("token");

    const res = await fetch(
      `http://localhost:5000/api/customers/${customerId}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!res.ok) throw new Error();

    row.remove();
    alert("Xóa khách hàng thành công");
  } catch (err) {
    alert("Xóa khách hàng thất bại");
  }
});
