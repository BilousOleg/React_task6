import { Form, Formik } from 'formik';
import { REGISTRATION_VALIDATION_SCHEMA } from '../../../utils/validation/validationSchemas';
import Input from '../Input';
import Checkbox from '../Checkbox';
import Radio from '../Radio';
import styles from './../Form.module.sass';

const inputClasses = {
  label: styles.inputLabel,
  error: styles.error,
  input: styles.input,
  valid: styles.valid,
  invalid: styles.invalid,
};

const radioClasses = {
  label: styles.radioLabel,
};

const checkboxClasses = {
  label: styles.checkboxLabel,
  error: styles.error,
};

function RegistrationForm() {
  const initialValues = {
    firstName: '',
    lastName: '',
    accountName: '',
    email: '',
    password: '',
    confirmPassword: '',
    subscriptionType: 'buyer',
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
      <Form className={styles.form}>
        <div className={styles.formGroup}>
          <Input
            name="firstName"
            type="text"
            placeholder="Your first name"
            max={32}
            classes={inputClasses}
          />
          <Input
            name="lastName"
            type="text"
            placeholder="Your last name"
            max={32}
            classes={inputClasses}
          />
        </div>
        <div className={styles.formGroup}>
          <Input
            name="accountName"
            type="text"
            placeholder="Your account name"
            max={32}
            classes={inputClasses}
          />
          <Input
            name="email"
            type="email"
            placeholder="example@gmail.com"
            max={32}
            classes={inputClasses}
          />
        </div>
        <div className={styles.formGroup}>
          <Input
            name="password"
            type="password"
            placeholder="Your password"
            classes={inputClasses}
          />
          <Input
            name="confirmPassword"
            type="password"
            placeholder="Confirm your password"
            classes={inputClasses}
          />
        </div>
        {/* Можна замість div додати ще компонент-обгортку для групи radio-кнопок, але поки так */}
        <div className={styles.radioGroup}>
          <Radio name="subscriptionType" value="buyer" classes={radioClasses}>
            <div className={styles.radioInfo}>
              <h4>Join As a Buyer</h4>
              <span>
                I am looking for a Name, Logo or Tagline for my business, brand
                or product
              </span>
            </div>
          </Radio>
          <Radio
            name="subscriptionType"
            value="creative"
            classes={radioClasses}
          >
            <div className={styles.radioInfo}>
              <h4>Join As a Creative</h4>
              <span>
                I plan to submit name ideas, Logo designs or sell names in
                Domain Marketplace
              </span>
            </div>
          </Radio>
        </div>
        <Checkbox name="isAgreed" classes={checkboxClasses}>
          <span>
            By clicking this checkbox, you agree to our{' '}
            <a href="#">Terms of Service</a>
          </span>
        </Checkbox>
        <button type="submit" className={styles.submitBtn}>
          Create Account
        </button>
      </Form>
    </Formik>
  );
}

export default RegistrationForm;
