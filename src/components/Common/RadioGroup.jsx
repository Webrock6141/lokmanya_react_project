export const RadioGroup = ({ children, value, onValueChange, className }) => (
  <div className={className}>{children}</div>
);

export const RadioGroupItem = ({ id, value, checked, onChange }) => (
  <input type="radio" id={id} name="radio-group" value={value} checked={checked} onChange={onChange} />
);
