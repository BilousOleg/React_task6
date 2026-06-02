import { Field } from 'formik';

function Checkbox({ name, classes, children, ...restProps }) {
  return (
    <Field name={name}>
      {({ field, form, meta }) => {
        return (
          <label className={classes.label}>
            <input
              {...restProps}
              {...field}
              type="checkbox"
              // Контроль стану checked
              checked={field.value}
            />
            {children}
            {meta.error && meta.touched && (
              <span className={classes.error}>{meta.error}</span>
            )}
          </label>
        );
      }}
    </Field>
  );
}

export default Checkbox;
