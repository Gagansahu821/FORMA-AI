import {
  claimFormSchema,
  type ClaimFormSchema,
} from "../extractors/schemaValidator";

export const generateClaimFormSchema = async (
  incidentDescription: string
): Promise<ClaimFormSchema> => {
  if (!incidentDescription.trim()) {
    throw new Error("Incident description cannot be empty.");
  }

  const description = incidentDescription.toLowerCase();

  const isAnimalCollision =
    description.includes("deer") ||
    description.includes("animal");

  const vehicle = description.includes("honda")
    ? "Honda"
    : description.includes("car")
      ? "Car"
      : "";

  const mockResult = {
    title: "Vehicle Insurance Claim Form",
    description: `Generated from: ${incidentDescription}`,
    category: "Vehicle Insurance",
    fields: [
      {
        name: "incidentType",
        label: "Incident Type",
        type: "select" as const,
        required: true,
        options: ["Animal Collision", "Road Accident", "Other"],
      },
      {
        name: "vehicle",
        label: "Vehicle",
        type: "text" as const,
        required: true,
        placeholder: "Enter vehicle name",
      },
      {
        name: "incidentDate",
        label: "Incident Date",
        type: "date" as const,
        required: true,
      },
      {
        name: "damageDescription",
        label: "Damage Description",
        type: "textarea" as const,
        required: true,
        placeholder: "Describe the damage",
      },
      {
        name: "estimatedCost",
        label: "Estimated Repair Cost",
        type: "number" as const,
        required: false,
        placeholder: "Enter estimated cost",
      },
    ],
  };

  const validatedResult = claimFormSchema.parse(mockResult);

  return {
    ...validatedResult,
    fields: validatedResult.fields.map((field) => ({
      ...field,
      ...(field.name === "incidentType"
        ? {
            defaultValue: isAnimalCollision
              ? "Animal Collision"
              : "Other",
          }
        : {}),
      ...(field.name === "vehicle" && vehicle
        ? { defaultValue: vehicle }
        : {}),
    })),
  } as ClaimFormSchema;
};