import React, { useEffect, useState } from 'react';
import { useLoginMutation } from '../app/userAPiSlice'
import { useDispatch } from 'react-redux';
import { setToken } from '../app/authSlice';
import { useNavigate } from 'react-router-dom';
import { InputText } from "primereact/inputtext";
import { FloatLabel } from "primereact/floatlabel";
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';


const UserLoginComponent = () => {

  const [login, { isError, isSuccess, error, data }] = useLoginMutation();

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: '',
    password: ''
  })

  useEffect(() => {
    console.log("isSuccess", isSuccess);
    if (isSuccess) {
      console.log("data", data);
      dispatch(setToken({ token: data.token }))

      navigate("/product/user");
    }
  }, [isSuccess]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    login(formData);
    // navigate("/produclot/user")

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
        <h2 style={{ textAlign: 'center' }}>Login</h2>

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

        <FloatLabel>
          <Password
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            toggleMask
            feedback={false}
            style={{ width: '250px' }}
          />
          <label htmlFor="password">סיסמה</label>
        </FloatLabel>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Button
            type="submit"
            label="התחברות"
            icon="pi pi-sign-in"
            className="w-full"
            style={{
              backgroundColor: '#D4AF37', // זהב
              color: 'black',
              border: 'none',
              fontWeight: '600',
            }} />

          <Button
            type="button"
            label="להרשמה"
            icon="pi pi-user-plus"
            onClick={() => navigate("/user/register")}
            className="w-full"
            style={{
              backgroundColor: '#D4AF37', // זהב
              color: 'black',
              border: 'none',
              fontWeight: '600',
            }}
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

};

export default UserLoginComponent;

