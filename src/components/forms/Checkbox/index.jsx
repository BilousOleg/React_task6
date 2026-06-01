import { Field } from 'formik';

function Checkbox({ name, children, ...restProps }) {
  return (
    <Field name={name}>
      {({ field, form, meta }) => {
        return (
          <label>
            <input
              {...restProps}
              {...field}
              type="checkbox"
              // Контроль стану checked
              checked={field.value}
            />
            {meta.error && meta.touched && <span>{meta.error}</span>}
            {children}
          </label>
        );
      }}
    </Field>
  );
}

export default Checkbox;
