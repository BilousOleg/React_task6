import { Form, Formik } from 'formik';
import { LOGIN_VALIDATION_SCHEMA } from '../../../utils/validation/validationSchemas';
import Input from '../Input';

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
      <Form>
        <Input name="email" type="email" placeholder="example@gmail.com" />
        <Input name="password" type="password" />
        <button type="submit">Login</button>
      </Form>
    </Formik>
  );
}

export default LoginForm;
