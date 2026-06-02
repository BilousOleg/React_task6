import { Field } from 'formik';
import classNames from 'classnames';

function Input({ name, max, classes, ...restProps }) {
  return (
    <Field name={name}>
      {({ field, form, meta }) => {
        const inputClassNames = classNames(classes.input, {
          [classes.valid]: !meta.error && meta.touched,
          [classes.invalid]: meta.error && meta.touched,
        });

        return (
          <label className={classes.label}>
            <input
              maxLength={max}
              className={inputClassNames}
              {...restProps}
              {...field}
            />
            {meta.error && meta.touched && (
              <span className={classes.error}>{meta.error}</span>
            )}
          </label>
        );
      }}
    </Field>
  );
}

export default Input;
