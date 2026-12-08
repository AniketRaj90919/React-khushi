// function Input({ placeholder, type }) {
//   return (
//     <input
//       type={type}
//       placeholder={placeholder}
//     />
//   );
// }

// export default Input;

// function Input({ type, name, placeholder, value, onChange }) {
//   return (
//     <input
//       type={type}
//       name={name}
//       placeholder={placeholder}
//       value={value}
//       onChange={onChange}
//     />
//   );
// }

// export default Input;

// 
function Input({ type, name, placeholder, value, onChange, required }) {
  return (
    <input
      type={type}
      name={name}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      required={required}
    />
  );
}

export default Input;
