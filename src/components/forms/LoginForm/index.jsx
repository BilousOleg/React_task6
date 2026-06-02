import { ErrorMessage, Field, Form, Formik } from 'formik';
import { LOGIN_VALIDATION_SCHEMA } from '../../../utils/validation/validationSchemas';
import Input from '../Input';
import styles from './../Form.module.sass';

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
        <label className={styles.inputLabel}>
          <Field
            name="email"
            type="email"
            placeholder="example@gmail.com"
            max={32}
            className={styles.input}
          />
          <ErrorMessage name="email">
            {(msg) => <span className={styles.error}>{msg}</span>}
          </ErrorMessage>
        </label>

        <label className={styles.inputLabel}>
          <Field
            name="password"
            type="password"
            placeholder="Your password"
            max={32}
            className={styles.input}
          />
          <ErrorMessage name="password">
            {(msg) => <span className={styles.error}>{msg}</span>}
          </ErrorMessage>
        </label>
        <button type="submit" className={styles.submitBtn}>
          LOGIN
        </button>
      </Form>
    </Formik>
  );
}

export default LoginForm;
