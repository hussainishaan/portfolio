"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import Button from "./Button";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  else if (values.name.trim().length < 2) errors.name = "Name must be at least 2 characters.";

  if (!values.email.trim()) errors.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(values.email.trim())) errors.email = "Please enter a valid email address.";

  if (!values.subject.trim()) errors.subject = "Please add a subject.";

  if (!values.message.trim()) errors.message = "Please write a message.";
  else if (values.message.trim().length < 10) errors.message = "Message must be at least 10 characters.";

  return errors;
}

const initial = { name: "", email: "", subject: "", message: "" };

export default function ContactForm() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const next = { ...values, [name]: value };
    setValues(next);
    setSent(false);
    // Re-validate live once the user has visited the field.
    if (touched[name]) setErrors(validate(next));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors(validate(values));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    setTouched({ name: true, email: true, subject: true, message: true });
    if (Object.keys(found).length > 0) return;

    setSending(true);
    // Demo only: replace this block with a real request, e.g.
    //   await fetch("https://formspree.io/f/your-id", { method: "POST", body: JSON.stringify(values) })
    await new Promise((r) => setTimeout(r, 900));
    setSending(false);
    setSent(true);
    setValues(initial);
    setTouched({});
    setErrors({});
  };

  const field = (name, label, props = {}) => {
    const showError = touched[name] && errors[name];
    const Tag = props.textarea ? "textarea" : "input";
    return (
      <div className={`field ${showError ? "invalid" : ""}`}>
        <label htmlFor={name}>{label}</label>
        <Tag
          id={name}
          name={name}
          value={values[name]}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={showError ? "true" : "false"}
          aria-describedby={showError ? `${name}-error` : undefined}
          type={props.textarea ? undefined : props.type || "text"}
          rows={props.textarea ? 6 : undefined}
          placeholder={props.placeholder}
          autoComplete={props.autoComplete}
        />
        {showError && (
          <p className="error-text" id={`${name}-error`} role="alert">
            {errors[name]}
          </p>
        )}
      </div>
    );
  };

  return (
    <form className="card" onSubmit={handleSubmit} noValidate>
      {sent && (
        <div className="alert-success" role="status">
          <CheckCircle2 size={20} />
          <span>Thanks! Your message has been sent. I will get back to you soon.</span>
        </div>
      )}

      {field("name", "Your name", { placeholder: "Jane Doe", autoComplete: "name" })}
      {field("email", "Email address", { type: "email", placeholder: "jane@example.com", autoComplete: "email" })}
      {field("subject", "Subject", { placeholder: "Internship opportunity" })}
      {field("message", "Message", { textarea: true, placeholder: "Tell me about your project or opportunity..." })}

      <Button type="submit" disabled={sending} icon={<Send size={16} />}>
        {sending ? "Sending..." : "Send message"}
      </Button>
    </form>
  );
}
