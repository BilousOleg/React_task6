import { Form, Formik } from 'formik';
import { LOGIN_VALIDATION_SCHEMA } from '../../../utils/validation/validationSchemas';
import Input from '../Input';
import styles from './../Form.module.sass';

const classes = {
  label: styles.inputLabel,
  error: styles.error,
  input: styles.input,
  valid: styles.valid,
  invalid: styles.invalid,
};

function LoginForm() {
  const initialValues = { email: '', password: '' };

  const handleSubmit = (values, formikBag) => {
    console.log('Submit form with values:', values);
    // console.log(formikBag);
    formikBag.resetForm();
  };

  return (
    <Formik
      initialValues={initialValues}
      onSubmit={handleSubmit}
      validationSchema={LOGIN_VALIDATION_SCHEMA}
    >
      <Form className={styles.form}>
        <Input
          name="email"
          type="email"
          placeholder="example@gmail.com"
          max={32}
          classes={classes}
        />
        <Input
          name="password"
          type="password"
          placeholder="Your password"
          max={32}
          classes={classes}
        />
        <button type="submit" className={styles.submitBtn}>
          LOGIN
        </button>
      </Form>
    </Formik>
  );
}

export default LoginForm;
