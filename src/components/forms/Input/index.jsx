import { Field } from 'formik';

function Input({ name, ...restProps }) {
  return (
    <Field name={name}>
      {({ field, form, meta }) => (
        <label>
          <input {...restProps} {...field} />
          {meta.error && meta.touched && <span>{meta.error}</span>}
        </label>
      )}
    </Field>
  );
}

export default Input;
