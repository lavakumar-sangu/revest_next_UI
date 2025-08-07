export type FieldType = "TEXT" | "LIST" | "RADIO";

export interface FormField {
    id: number;
    name: string;
    fieldType: FieldType;
    defaultValue?: string;
    required?: boolean;
    minLength?: number;
    maxLength?: number;
    listOfValues1?: string[];
}

export const fields: FormField[] = [
    {
        id: 1,
        name: "Full Name",
        fieldType: "TEXT",
        minLength: 1,
        maxLength: 100,
        defaultValue: "",
        required: true,
    },
    {
        id: 2,
        name: "Email",
        fieldType: "TEXT",
        minLength: 1,
        maxLength: 50,
        defaultValue: "",
        required: true,
    },
    {
        id: 6,
        name: "Gender",
        fieldType: "LIST",
        defaultValue: "Male",
        required: true,
        listOfValues1: ["Male", "Female", "Others"],
    },
    {
        id: 7,
        name: "Love React?",
        fieldType: "RADIO",
        defaultValue: "Yes",
        required: true,
        listOfValues1: ["Yes", "No"],
    },
];

