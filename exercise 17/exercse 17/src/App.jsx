
import useForm from "./useForm";

function App() {
  const { values, handleChange, handleSubmit } = useForm({
    name: "",
    motherName: "",
    phone: "",
    email: "",
    message: "",
  });

  return (
    <div>
      <h2>Custom Hook</h2>

      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input name="name" value={values.name} onChange={handleChange} />
        <br />

        <label>mother name:</label>
        <input name="motherName" value={values.motherName} onChange={handleChange} />
        <br />

        <label>Phone:</label>
        <input name="phone" value={values.phone} onChange={handleChange} />
        <br />

        <label>Email:</label>
        <input name="email" value={values.email} onChange={handleChange} />
        <br />

        <label>Message:</label>
        <textarea name="message" value={values.message} onChange={handleChange} />
        <br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default App;
