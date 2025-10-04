import React from 'react';

interface Props extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}
const TextInput = React.forwardRef<HTMLInputElement, Props>(({ label, error, ...props }, ref) => {
  return (
    <div className="field">
      <label className="label">{label}</label>
      <input ref={ref} className="input" {...props} />
      {error ? <div style={{ color: '#ef4444', marginTop: 6 }}>{error}</div> : null}
    </div>
  );
});
TextInput.displayName = 'TextInput';
export default TextInput;