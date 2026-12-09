import Branch from "../models/branch.js";

const branchFields = [
  "title",
  "shortLabel",
  "subtitle",
  "tagLabel",
  "address",
  "city",
  "timing",
  "phone",
  "isMain",
  "isNew",
  "directionsUrl",
  "mapSrc",
];

const pickBranchFields = (body) =>
  Object.fromEntries(
    branchFields
      .filter((field) => body[field] !== undefined)
      .map((field) => [field, body[field]])
  );

export const getBranches = async (req, res) => {
  try {
    const branches = await Branch.find().sort({ isMain: -1, createdAt: 1 });
    return res.status(200).json({ success: true, data: branches });
  } catch (error) {
    console.error("Error fetching branches:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch branches",
    });
  }
};

export const createBranch = async (req, res) => {
  try {
    const branchData = pickBranchFields(req.body);
    const requiredFields = ["title", "address", "city", "timing", "phone"];
    if (
      requiredFields.some(
        (field) =>
          typeof branchData[field] !== "string" || !branchData[field].trim()
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Branch name, address, city, hours, and phone are required",
      });
    }

    if (branchData.isMain) {
      await Branch.updateMany({}, { $set: { isMain: false } });
    }

    const branch = await Branch.create(branchData);
    return res.status(201).json({
      success: true,
      message: "Branch created",
      data: branch,
    });
  } catch (error) {
    console.error("Error creating branch:", error);
    return res.status(error.name === "ValidationError" ? 400 : 500).json({
      success: false,
      message: error.message || "Failed to create branch",
    });
  }
};

export const updateBranch = async (req, res) => {
  try {
    const branchData = pickBranchFields(req.body);
    const existingBranch = await Branch.findById(req.params.id);
    if (!existingBranch) {
      return res.status(404).json({
        success: false,
        message: "Branch not found",
      });
    }

    if (branchData.isMain) {
      await Branch.updateMany(
        { _id: { $ne: req.params.id } },
        { $set: { isMain: false } }
      );
    }

    const branch = await Branch.findByIdAndUpdate(
      req.params.id,
      branchData,
      { new: true, runValidators: true }
    );

    return res.status(200).json({
      success: true,
      message: "Branch updated",
      data: branch,
    });
  } catch (error) {
    console.error("Error updating branch:", error);
    return res
      .status(
        error.name === "ValidationError" || error.name === "CastError" ? 400 : 500
      )
      .json({
      success: false,
      message: error.message || "Failed to update branch",
    });
  }
};

export const deleteBranch = async (req, res) => {
  try {
    const branch = await Branch.findByIdAndDelete(req.params.id);
    if (!branch) {
      return res.status(404).json({
        success: false,
        message: "Branch not found",
      });
    }

    return res.status(200).json({ success: true, message: "Branch deleted" });
  } catch (error) {
    console.error("Error deleting branch:", error);
    return res.status(error.name === "CastError" ? 400 : 500).json({
      success: false,
      message: error.message || "Failed to delete branch",
    });
  }
};
