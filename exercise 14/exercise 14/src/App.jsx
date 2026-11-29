
import { useState } from "react";
import "./App.css";

function App() {
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    dob: "",
    email: "",
    address: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const nextStep = () => {
    if (step < 3) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Registration Completed!");
  };

  return (
    <div className="container">
      <div className="steps">
        <div className={step >= 1 ? "active" : ""}>
          <span>1</span> Sign Up
        </div>

        <div className={step >= 2 ? "active" : ""}>
          <span>2</span> Message
        </div>

        <div className={step >= 3 ? "active" : ""}>
          <span>3</span> Confirm
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        {step === 1 && (
          <div className="form-grid">
            <div>
              <label>First name</label>
              <input
                type="text"
                name="firstName"
                placeholder="First name"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Last name</label>
              <input
                type="text"
                name="lastName"
                placeholder="Last name"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Date of Birth</label>
              <input
                type="date"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="w@email.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="full">
              <label>Address</label>
              <input
                type="text"
                name="address"
                placeholder="Address"
                value={formData.address}
                onChange={handleChange}
                required
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <label>Message</label>
            <textarea
              name="message"
              placeholder="Write your message..."
              value={formData.message}
              onChange={handleChange}
              required
            />
          </div>
        )}

        {step === 3 && (
          <div className="confirm">
            <h2>Confirm Details</h2>
            <p><b>First Name:</b> {formData.firstName}</p>
            <p><b>Last Name:</b> {formData.lastName}</p>
            <p><b>Date of Birth:</b> {formData.dob}</p>
            <p><b>Email:</b> {formData.email}</p>
            <p><b>Address:</b> {formData.address}</p>
            <p><b>Message:</b> {formData.message}</p>
          </div>
        )}

        <div className="buttons">
          {step > 1 && (
            <button type="button" onClick={prevStep}>
              ← Previous
            </button>
          )}

          {step < 3 ? (
            <button type="button" onClick={nextStep}>
              Next Step →
            </button>
          ) : (
            <button type="submit">
              Submit ✓
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default App;
