import React, { useState } from 'react';
import axios from 'axios';
import {
    Form,
    FormGroup,
    Label,
    Input,
    Button
} from 'reactstrap';
const APIUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';


const CourseForm = () => {
    const [formData, setFormData] = useState({
        title: "",
        subtitle: "",
        description: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // ✅ if CRA (Create React App) and you set proxy in package.json → "proxy": "http://localhost:5000"
            const res = await axios.post(`${APIUrl}/api/courses`, formData);

            // ✅ If no proxy, use full backend URL:
            // const res = await axios.post('http://localhost:5000/api/courses', formData);

            alert("✅ Course Added Successfully!");
            console.log(res.data);

            setFormData({ title: "", subtitle: "", description: "" });
        } catch (error) {
            console.error("Error adding course:", error);
            alert(error.response?.data?.error || error.message);
        }
    };

    return (
        <Form onSubmit={handleSubmit}>
            <FormGroup>
                <Label for="title">Title</Label>
                <Input
                    id="title"
                    name="title"
                    placeholder="Enter course title"
                    type="text"
                    value={formData.title}
                    onChange={handleChange}
                />
            </FormGroup>

            <FormGroup>
                <Label for="subtitle">Subtitle</Label>
                <Input
                    id="subtitle"
                    name="subtitle"
                    placeholder="Enter course subtitle"
                    type="text"
                    value={formData.subtitle}
                    onChange={handleChange}
                />
            </FormGroup>

            <FormGroup>
                <Label for="description">Description</Label>
                <Input
                    id="description"
                    name="description"
                    placeholder="Enter course description"
                    type="textarea"
                    value={formData.description}
                    onChange={handleChange}
                />
            </FormGroup>

            <Button color="primary" type="submit">Submit</Button>
        </Form>
    );
};

export default CourseForm;
