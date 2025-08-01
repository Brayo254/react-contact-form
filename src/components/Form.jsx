import React, { useState } from "react";
import Toast from "./Toast";

const Form = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    queryType: "",
    message: "",
    consent: false,
  });
  const [error, setError] = useState({
    firstName: "",
    lastName: "",
    email: "",
    queryType: "",
    message: "",
    consent: "",
  });
  const emailRegExp =
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
  // const [isSubmitting, setIsSubmitting] = useState(false);

  const [showToast, setShowToast] = useState(false);

  const handleCheckBoxChange = (e) => {
    const checked = e.target.checked;
    setFormData((prev) => ({ ...prev, consent: checked }));
    setError((prev) => ({ ...prev, consent: "" }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    let isValid = true;
    // firstname
    if (!formData.firstName.trim()) {
      setError((prev) => ({
        ...prev,
        firstName: "First name cannot be empty",
      }));
      isValid = false;
    }
    // last name

    if (!formData.lastName.trim()) {
      setError((prev) => ({ ...prev, lastName: "Last name cannot be empty" }));
      isValid = false;
    }
    // email
    if (!formData.email.trim()) {
      setError((prev) => ({ ...prev, email: "Email cannot be empty" }));
      isValid = false;
    } else if (!emailRegExp.test(formData.email)) {
      setError((prev) => ({ ...prev, email: "This email format is invalid" }));
      isValid = false;
    }
    // unselected radio
    if (!formData.queryType) {
      setError((prev) => ({ ...prev, queryType: "Choose one" }));
      isValid = false;
    } else {
      setError((prev) => ({ ...prev, queryType: "" }));
    }
    // message
    if (!formData.message.trim()) {
      setError((prev) => ({ ...prev, message: "Message cannot be empty" }));
      isValid = false;
    }

    // checkbox
    if (!formData.consent) {
      setError((prev) => ({
        ...prev,
        consent: "Tick the checkbox before submitting",
      }));
      isValid = false;
    }

    if (isValid) {
      setShowToast(true);
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        queryType: "",
        message: "",
        consent: false,
      });
    }
  };
  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError((prev) => ({ ...prev, [e.target.name]: "" }));
  };
  const handleRadioChange = (e) => {
    setFormData((prev) => ({ ...prev, queryType: e.target.value }));
    setError((prev) => ({ ...prev, queryType: "" }));
  };

  return (
    <div className="form-container">
      <Toast
        message="Thanks for completing the form. We'll be in touch soon!"
        visible={showToast}
        onClose={() => setShowToast(false)}
        duration={5000}
      />
      <form className="myForm" onSubmit={handleSubmit}>
        <div className="form-heading">Contact Us</div>

        {/* Updated names container */}
        <div className="names-container">
          <div className="name-group">
            <label htmlFor="firstName">First Name</label>
            <input
              name="firstName"
              label="firstName"
              value={formData.firstName}
              error={error.firstName}
              onChange={handleChange}
              type="text"
              placeholder="John"
            />
            {<div className="error">{error.firstName}</div>}
          </div>
          <div className="name-group">
            <label htmlFor="lastName">Last Name</label>
            <input
              name="lastName"
              onChange={handleChange}
              value={formData.lastName}
              error={error.lastName}
              type="text"
              placeholder="Appleseed"
            />
            {error.lastName && <div className="error">{error.lastName} </div>}
          </div>
        </div>

        {/* Email container */}
        <div className="email-container">
          <label htmlFor="email">Email</label>
          <input
            name="email"
            onChange={handleChange}
            error={error.email}
            value={formData.email}
            type="email"
            placeholder="email@example.com"
          />
          {error.email && <div className="error">{error.email}</div>}
        </div>

        <div className="query-container">
          <label>Query Type</label>
          <div className="radio-group">
            <div className="radio-option one">
              <input
                name="queryType"
                value="general"
                type="radio"
                checked={formData.queryType === "general"}
                id="general"
                onChange={handleRadioChange}
                error={error.queryType}
              />
              <label htmlFor="general">General Enquiry</label>
            </div>
            <div className="radio-option two">
              <input
                name="queryType"
                value="support"
                type="radio"
                checked={formData.queryType === "support"}
                id="support"
                onChange={handleRadioChange}
                error={error.queryType}
              />
              <label htmlFor="support">Support Request</label>
            </div>
          </div>
          {error.queryType && <div className="error">{error.queryType}</div>}
        </div>

        {/* Message container */}
        <div className="message-container">
          <label name="message" label="message" htmlFor="message">
            Message
          </label>
          <textarea
            name="message"
            value={formData.message}
            error={error.message}
            onChange={handleChange}
            placeholder="Your Message"
          ></textarea>
          {error.message && <div className="error">{error.message}</div>}
        </div>

        <div className="consent-container">
          <div className="consent-group">
            <input
              name="consent"
              onChange={handleCheckBoxChange}
              type="checkbox"
              checked={formData.consent}
            />
            <label label="consent" name="consent" htmlFor="consent">
              I consent to being contacted by the team
            </label>
          </div>
        </div>
        {error.consent && <div className="error">{error.consent}</div>}

        {/* Button container */}
        <div className="button-container">
          <button type="submit" className="submit-btn">
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};
export default Form;
