
import { useState } from "react";
import "./App.css";

function App() {
  const [form, setForm] = useState({
    fullName: "mc",
    email: "e@email.com",
    role: "Frontend Developer",
    experience: "5",
    skills: ["React", "JavaScript", "Node.js"],
    terms: true,
    notifications: true,
  });

  const handleSkill = (skill) => {
    setForm((prev) => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter((s) => s !== skill)
        : [...prev.skills, skill],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Application Submitted Successfully!");
    console.log(form);
  };

  return (
    <div className="page">
      <form className="form-card" onSubmit={handleSubmit}>
        <h2>Developer Application Form</h2>

        <label>Full Name</label>
        <input
          type="text"
          value={form.fullName}
          onChange={(e) =>
            setForm({ ...form, fullName: e.target.value })
          }
          required
        />

        <label>Email</label>
        <input
          type="email"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
          required
        />

        <label>Role</label>
        <select
          value={form.role}
          onChange={(e) =>
            setForm({ ...form, role: e.target.value })
          }
        >
          <option>Frontend Developer</option>
          <option>Backend Developer</option>
          <option>Full Stack Developer</option>
          <option>UI/UX Designer</option>
        </select>

        <label>Years of Experience</label>
        <input
          type="number"
          min="0"
          value={form.experience}
          onChange={(e) =>
            setForm({ ...form, experience: e.target.value })
          }
        />

        <label>Skills</label>
        <div className="skills">
          {[
            "React",
            "JavaScript",
            "TypeScript",
            "Node.js",
            "Python",
            "Java",
            "UI Design",
            "API Development",
          ].map((skill) => (
            <label className="skill" key={skill}>
              <input
                type="checkbox"
                checked={form.skills.includes(skill)}
                onChange={() => handleSkill(skill)}
              />
              {skill}
            </label>
          ))}
        </div>

        <div className="options">
          <label>
            <input
              type="checkbox"
              checked={form.terms}
              onChange={(e) =>
                setForm({ ...form, terms: e.target.checked })
              }
              required
            />
            I agree to the terms and conditions
          </label>

          <label>
            <input
              type="checkbox"
              checked={form.notifications}
              onChange={(e) =>
                setForm({
                  ...form,
                  notifications: e.target.checked,
                })
              }
            />
            Receive notifications about new opportunities
          </label>
        </div>

        <button type="submit">Submit Application</button>
      </form>
    </div>
  );
}

export default App;
