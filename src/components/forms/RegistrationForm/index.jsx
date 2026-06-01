import { ErrorMessage, Form, Formik } from 'formik';
import { REGISTRATION_VALIDATION_SCHEMA } from '../../../utils/validation/validationSchemas';
import Input from '../Input';
import Checkbox from '../Checkbox';
import Radio from '../Radio';

function RegistrationForm() {
  const initialValues = {
    firstName: '',
    lastName: '',
    accountName: '',
    email: '',
    password: '',
    confirmPassword: '',
    subscriptionType: '',
    isAgreed: false,
  };

  const handleSubmit = (values, formikBag) => {
    console.log('Submit form with values:', values);
    formikBag.resetForm();
  };

  return (
    <Formik
      initialValues={initialValues}
      onSubmit={handleSubmit}
      validationSchema={REGISTRATION_VALIDATION_SCHEMA}
    >
      <Form>
        <Input name="firstName" type="text" placeholder="Your first name" />
        <Input name="lastName" type="text" placeholder="Your last name" />
        <Input name="accountName" type="text" placeholder="Your account name" />
        <Input name="email" type="email" placeholder="example@gmail.com" />
        <Input name="password" type="password" />
        <Input name="confirmPassword" type="password" />
        {/* Можна замість div додати ще компонент-обгортку для групи radio-кнопок, але поки так */}
        <div>
          <Radio name="subscriptionType" value="buyer">
            <h4>Join As a Buyer</h4>
            <span>
              I am looking for a Name, Logo or Tagline for my business, brand or
              product
            </span>
          </Radio>
          <Radio name="subscriptionType" value="creative">
            <h4>Join As a Creative</h4>
            <span>
              I plan to submit name ideas, Logo designs or sell names in Domain
              Marketplace
            </span>
          </Radio>
          <ErrorMessage name="subscriptionType" component="span" />
        </div>
        <Checkbox name="isAgreed">
          <span>
            By clicking this checkbox, you agree to our{' '}
            <a href="#">Terms of Service</a>
          </span>
        </Checkbox>
        <button type="submit">Create account</button>
      </Form>
    </Formik>
  );
}

export default RegistrationForm;
