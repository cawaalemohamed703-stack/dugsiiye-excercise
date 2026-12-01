
import { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("ww");
  const [email, setEmail] = useState("q@gmail.com");
  const [grade, setGrade] = useState("Grade 9");
  const [subjects, setSubjects] = useState(["Mathematics"]);

  const handleSubject = (subject) => {
    setSubjects((prev) =>
      prev.includes(subject)
        ? prev.filter((item) => item !== subject)
        : [...prev, subject]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Registration Successful!");
    console.log({ name, email, grade, subjects });
  };

  return (
    <div className="container">
      <form className="registration-form" onSubmit={handleSubmit}>
        <h2>Student Registration</h2>

        <label>Student Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Grade Level</label>
        <select
          value={grade}
          onChange={(e) => setGrade(e.target.value)}
        >
          <option>Grade 9</option>
          <option>Grade 10</option>
          <option>Grade 11</option>
          <option>Grade 12</option>
        </select>

        <label>Subjects Interest</label>

        <div className="subjects">
          {["Mathematics", "Science", "English"].map((subject) => (
            <label key={subject}>
              <input
                type="checkbox"
                checked={subjects.includes(subject)}
                onChange={() => handleSubject(subject)}
              />
              {subject}
            </label>
          ))}
        </div>

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default App;
