// import './App.css';
import React, { useEffect, useState } from 'react'
import { useRegisterMutation } from "../app/userAPiSlice";
import { useNavigate } from "react-router-dom"
import { InputText } from "primereact/inputtext";
import { FloatLabel } from "primereact/floatlabel";
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';

function UserRegisterComponent() {

    const [register, { isError, isSuccess, error, isLoading, data }] = useRegisterMutation();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: '',
        password: '',
        name: '',
        email: '',
        phon: ''
    })


    useEffect(() => {
        if (isSuccess) {
            console.log("login");
        }
    }, [isSuccess])

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const result = await register(formData).unwrap();
            console.log("נרשמת בהצלחה", result);
            navigate("/user/login")

        } catch (err) {
            console.error("שגיאה בהרשמה:", err);
        }
    }

    return (
        <div
            style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                minHeight: '100vh',
                backgroundColor: '#f9f9f9'
            }}
        >
            <form
                onSubmit={handleSubmit}
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1.5rem',
                    padding: '2rem',
                    border: '1px solid #ddd',
                    borderRadius: '8px',
                    backgroundColor: 'white',
                    minWidth: '300px',
                    alignItems: 'center'
                }}
            >
                <h2 style={{ textAlign: 'center' }}>regiser</h2>

                <FloatLabel>
                    <InputText
                        id="username"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        required
                        style={{ width: '250px' }}
                    />
                    <label htmlFor="username">Username</label>
                </FloatLabel>

                <FloatLabel  >
                    <Password
                        id="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        toggleMask
                        feedback={false}
                        required
                        style={{ width: '250px' }}
                    />
                    <label htmlFor="password">password</label>
                </FloatLabel>

                <FloatLabel>
                    <InputText
                        id="name"
                        name="name" value={formData.name}
                        onChange={handleChange}
                        feedback={false}
                        required
                        style={{ width: '250px' }}
                    />
                    <label htmlFor="name">name</label>
                </FloatLabel>

                <FloatLabel>
                    <InputText
                        id="email"
                        name="email" value={formData.email}
                        onChange={handleChange}
                        email
                        required
                        style={{ width: '250px' }}
                    />
                    <label htmlFor="email">email</label>
                </FloatLabel>
                <FloatLabel>
                    <InputText
                        id="phon"
                        name="phon" value={formData.phon}
                        onChange={handleChange}
                        required
                        number
                        style={{ width: '250px' }}
                    />
                    <label htmlFor="phon">phon</label>
                </FloatLabel>

                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                   
                    <Button
                        type="submit"
                        label="להרשמה"
                        icon="pi pi-user-plus"
                        onClick={() => navigate("/user/login")}
                        className="p-button-primary"
                        style={{ width: '120px' }}
                    />
                </div>

                {isError && (
                    <p style={{ color: 'red', textAlign: 'center' }}>
                        שגיאה: {error?.data?.message}
                    </p>
                )}
            </form>
        </div>
    );


 

}

export default UserRegisterComponent;
