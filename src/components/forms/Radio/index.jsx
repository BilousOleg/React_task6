import { Field } from 'formik';

function Radio({ name, value, children, ...restProps }) {
  return (
    <Field name={name}>
      {({ field }) => (
        <label>
          <input
            {...restProps}
            {...field}
            type="radio"
            value={value}
            // Контроль стану checked
            checked={field.value === value}
          />
          {children}
        </label>
      )}
    </Field>
  );
}

export default Radio;
