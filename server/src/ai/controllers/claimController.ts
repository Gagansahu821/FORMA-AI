import { Request, Response } from "express";
import { generateClaimFormSchema } from "../chains/claimChain";
import Form from "../../models/Form";

export const generateClaimForm = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { incidentDescription } = req.body;

    if (
      typeof incidentDescription !== "string" ||
      !incidentDescription.trim()
    ) {
      res.status(400).json({
        success: false,
        message: "Incident description is required.",
      });
      return;
    }

    const formSchema = await generateClaimFormSchema(
      incidentDescription
    );

    const savedForm = await Form.create({
      ...formSchema,
      createdBy: req.user?.userId,
      status: "draft",
    });

    res.status(201).json({
      success: true,
      message: "Claim form generated and saved successfully.",
      data: savedForm,
    });
  } catch (error) {
    console.error("AI form generation failed:", error);

    res.status(500).json({
      success: false,
      message: "Failed to generate and save claim form.",
    });
  }
};