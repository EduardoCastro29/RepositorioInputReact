import React from "react";

const InputText = ({ label, placeholder, value, onChange, type }) => {
  return (
    <div className="inputStyle input-group mb-3">
      <input
        onChange={onChange}
        value={value}
        type={type}
        class="form-control"
        placeholder={placeholder}
        aria-label={label}
        aria-describedby="basic-addon1"
      />
    </div>
  );
};

export default InputText;
