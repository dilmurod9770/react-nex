function Input({ label, placeholder, type }) {
  return (
    <div style={{ marginBottom: "15px" }}>
      <label>{label}</label>
      <br />
      <input
        type={type}
        placeholder={placeholder}
      />
    </div>
  );
}

export default Input;