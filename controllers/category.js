import Category from "../models/category.js";

const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find();
    res.status(200).json({
      success: true,
      categories,
    });
  } catch (err) {
    res
      .status(500)
      .json({
        success: false,
        message: "Failed to retrieve categories",
        error: err.message,
      });
  }
};

export default getAllCategories;
