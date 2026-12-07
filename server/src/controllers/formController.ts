import { Request, Response } from "express";
import Form from "../models/Form";

export const createForm = async (req: Request, res: Response) => {
  try {
    const { title, description, category, fields } = req.body;

    if (
      typeof title !== "string" ||
      !title.trim() ||
      typeof category !== "string" ||
      !category.trim() ||
      !Array.isArray(fields) ||
      fields.length === 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Title, category, and at least one field are required",
      });
    }

    if (!req.user?.userId) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const form = await Form.create({
      title: title.trim(),
      description,
      category: category.trim(),
      fields,
      createdBy: req.user.userId,
    });

    return res.status(201).json({
      success: true,
      message: "Form created successfully",
      form,
    });
  } catch (error) {
    console.error("Create form error:", error);

    return res.status(400).json({
      success: false,
      message: "Unable to create form. Please check the provided data.",
    });
  }
};
export const getForms = async (req: Request, res: Response) => {
  try {
    if (!req.user?.userId) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const forms = await Form.find({
      createdBy: req.user.userId,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: forms.length,
      forms,
    });
  } catch (error) {
    console.error("Get forms error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve forms",
    });
  }
};
export const getFormById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!req.user?.userId) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const form = await Form.findOne({
      _id: id,
      createdBy: req.user.userId,
    });

    if (!form) {
      return res.status(404).json({
        success: false,
        message: "Form not found",
      });
    }

    return res.status(200).json({
      success: true,
      form,
    });
  } catch (error) {
    console.error("Get form by ID error:", error);

    return res.status(400).json({
      success: false,
      message: "Invalid form ID",
    });
  }
};
export const updateForm = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { title, description, category, fields, status } = req.body;

    if (!req.user?.userId) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    if (
      title === undefined &&
      description === undefined &&
      category === undefined &&
      fields === undefined &&
      status === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "At least one field is required for update",
      });
    }

    const allowedFields = ["title", "description", "category", "fields", "status"];
    const invalidFields = Object.keys(req.body).filter(
      (key) => !allowedFields.includes(key)
    );

    if (invalidFields.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Invalid fields: ${invalidFields.join(", ")}`,
      });
    }

    const form = await Form.findOneAndUpdate(
      {
        _id: id,
        createdBy: req.user.userId,
      },
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!form) {
      return res.status(404).json({
        success: false,
        message: "Form not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Form updated successfully",
      form,
    });
  } catch (error) {
    console.error("Update form error:", error);

    return res.status(400).json({
      success: false,
      message: "Unable to update form. Please check the provided data.",
    });
  }
};
export const deleteForm = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!req.user?.userId) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const form = await Form.findOneAndDelete({
      _id: id,
      createdBy: req.user.userId,
    });

    if (!form) {
      return res.status(404).json({
        success: false,
        message: "Form not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Form deleted successfully",
    });
  } catch (error) {
    console.error("Delete form error:", error);

    return res.status(400).json({
      success: false,
      message: "Invalid form ID",
    });
  }
};