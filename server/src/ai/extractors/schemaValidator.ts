import { z } from "zod";

const fieldSchema = z
  .object({
    name: z.string().min(1),
    label: z.string().min(1),
    type: z.enum([
      "text",
      "textarea",
      "number",
      "email",
      "date",
      "select",
      "radio",
      "checkbox",
      "file",
    ]),
    required: z.boolean(),
    placeholder: z.string().optional(),
options: z.array(z.string()).optional(),
defaultValue: z.union([
  z.string(),
  z.number(),
  z.boolean(),
]).optional(),
  })
  .superRefine((field, ctx) => {
    if (
      (field.type === "select" || field.type === "radio") &&
      (!field.options || field.options.length === 0)
    ) {
      ctx.addIssue({
        code: "custom",
        message: "Select and radio fields must have options.",
        path: ["options"],
      });
    }
  });

export const claimFormSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  category: z.string().min(1),
  fields: z.array(fieldSchema).min(1),
});

export type ClaimFormSchema = z.infer<typeof claimFormSchema>;