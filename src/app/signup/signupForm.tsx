'use client';

import { useForm, Controller } from 'react-hook-form';
import { TextField, MenuItem, Button, Typography, CardContent, Card, RadioGroup, FormControlLabel, Radio } from '@mui/material';
import { fields } from './index';

export default function DynamicForm() {
    const { control, handleSubmit } = useForm();

    const onSubmit = (data: any) => {
        console.log("Form data:", data);
    };

    return (
        <Card sx={{ maxWidth: 500, mx: "auto", mt: 5 }}>
            <CardContent>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <Typography variant="h5" component="h2" gutterBottom>
                        Signup Form
                    </Typography>

                    {fields.map((field) => (
                        <Controller
                            key={field.id}
                            name={field.name}
                            control={control}
                            defaultValue={field.defaultValue || ""}
                            rules={{
                                required: field.required,
                                minLength: field.minLength,
                                maxLength: field.maxLength,
                            }}
                            render={({ field: controllerField }) => {
                                if (field.fieldType === "TEXT") {
                                    return (
                                        <TextField
                                            label={field.name}

                                            {...controllerField}
                                            placeholder={`Enter ${field.name}`}
                                            fullWidth
                                            margin="normal"
                                            variant="outlined"
                                        />
                                    );
                                } else if (field.fieldType === "LIST") {
                                    return (
                                        <TextField
                                            select
                                            label={field.name}
                                            fullWidth
                                            margin="normal"
                                            variant="outlined"
                                            value={controllerField.value}
                                            onChange={controllerField.onChange}
                                            inputRef={controllerField.ref}
                                        >
                                            {field.listOfValues1?.map((option) => (
                                                <MenuItem key={option} value={option}>
                                                    {option}
                                                </MenuItem>
                                            ))}
                                        </TextField>
                                    );
                                } else if (field.fieldType === "RADIO") {
                                    return (
                                        <>
                                            <label>{field.name}</label>
                                            <RadioGroup row {...controllerField}>
                                                {field.listOfValues1?.map((option) => (
                                                    <FormControlLabel
                                                        key={option}
                                                        value={option}
                                                        control={<Radio />}
                                                        label={option}
                                                    />
                                                ))}
                                            </RadioGroup>
                                        </>
                                    );
                                }
                                return null;
                            }}
                        />
                    ))}

                    <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        fullWidth
                        sx={{ mt: 2 }}
                    >
                        Submit
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}
