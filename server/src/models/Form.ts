import mongoose, { Document, Schema, Types } from "mongoose";

export type FormFieldType =
  | "text"
  | "textarea"
  | "number"
  | "email"
  | "date"
  | "select"
  | "radio"
  | "checkbox"
  | "file";

export interface IFormField {
  name: string;
  label: string;
  type: FormFieldType;
  required: boolean;
  placeholder?: string;
  options?: string[];
defaultValue?: any;
}

export interface IForm extends Document {
  title: string;
  description?: string;
  category: string;
  fields: IFormField[];
  createdBy: Types.ObjectId;
  status: "draft" | "published";
  createdAt: Date;
  updatedAt: Date;
}

const formFieldSchema = new Schema<IFormField>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    label: {
      type: String,
      required: true,
      trim: true,
    },

    type: {
      type: String,
      enum: [
        "text",
        "textarea",
        "number",
        "email",
        "date",
        "select",
        "radio",
        "checkbox",
        "file",
      ],
      required: true,
    },

    required: {
      type: Boolean,
      default: false,
    },

    placeholder: {
      type: String,
      trim: true,
    },

    options: {
      type: [String],
      default: undefined,
    },
  },
  {
    _id: false,
  }
);

const formSchema = new Schema<IForm>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      trim: true,
    },

    category: {
      type: String,
      required: true,
      trim: true,
    },

    fields: {
      type: [formFieldSchema],
      required: true,
      validate: {
        validator: (fields: IFormField[]) => fields.length > 0,
        message: "A form must contain at least one field",
      },
    },

    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft",
    },
  },
  {
    timestamps: true,
  }
);

const Form = mongoose.model<IForm>("Form", formSchema);

export default Form;