exports.deleteCustomer = async (req, res) => {
  const { id } = req.params;

  try {
 
    await Customer.findByIdAndDelete(id);

    return res.status(200).json({
      message: "Xóa khách hàng thành công",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Xóa khách hàng thất bại",
    });
  }
};
