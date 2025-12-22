import './index.css';
import React from "react";
import { useForm } from "react-hook-form";
import App from "./App.jsx";     

function ContactForm() {
  // Initialize React Hook Form
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();

  // Handle form submission
  function onSubmit(data) {
    console.log("Form submitted:", data);
    alert(`Form Submitted!\n\nName: ${data.name}\nEmail: ${data.email}\nMessage: ${data.message}`);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ maxWidth: "400px", margin: "auto" }}>
      {/* Name Field */}
      <div>
        <label htmlFor="name">Name:</label><br />
        <input
          id="name"
          {...register("name", { required: "Name is required" })}
        />
        {errors.name && <p style={{ color: "red" }}>{errors.name.message}</p>}
      </div>

      {/* Email Field */}
      <div>
        <label htmlFor="email">Email:</label><br />
        <input
          id="email"
          type="email"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Invalid email address"
            }
          })}
        />
        {errors.email && <p style={{ color: "red" }}>{errors.email.message}</p>}
      </div>

      {/* Message Field */}
      <div>
        <label htmlFor="message">Message:</label><br />
        <textarea
          id="message"
          rows="4"
          {...register("message", {
            required: "Message is required",
            minLength: {
              value: 50,
              message: "Message must be at least 50 characters long"
            }
          })}
        />
        {errors.message && <p style={{ color: "red" }}>{errors.message.message}</p>}
      </div>

      <button type="submit">Submit</button>
    </form>
  );
}

export default ContactForm;