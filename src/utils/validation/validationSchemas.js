import * as yup from 'yup';

export const LOGIN_VALIDATION_SCHEMA = yup.object({
  email: yup.string().trim().email('check email').required(),
  password: yup
    .string()
    .matches(/^[A-Za-z\d!@#$%&_]+$/, 'password contains invalid characters')
    .matches(/\d/, 'password must contain a digit')
    .matches(/[A-Z]/, 'password must contain a capital letter')
    .matches(/[!@#$%&_]/, 'password must contain a special symbol')
    .min(6, 'min 6 symbols')
    .max(32, 'max 32 symbols')
    .required(),
});

export const REGISTRATION_VALIDATION_SCHEMA = yup.object({
  firstName: yup
    .string()
    .trim()
    .min(2, 'min 2 characters length')
    .max(32, 'max 32 characters length')
    .required('enter your first name'),
  lastName: yup
    .string()
    .trim()
    .min(2, 'min 2 characters length')
    .max(32, 'max 32 characters length')
    .required('enter your last name'),
  accountName: yup
    .string()
    .trim()
    .min(2, 'min 2 characters length')
    .max(32, 'max 32 characters length'),
  email: yup.string().trim().email('check email').required(),
  password: yup
    .string()
    .matches(/^[A-Za-z\d!@#$%&_]+$/, 'password contains invalid characters')
    .matches(/\d/, 'password must contain a digit')
    .matches(/[A-Z]/, 'password must contain a capital letter')
    .matches(/[!@#$%&_]/, 'password must contain a special symbol')
    .min(6, 'min 6 symbols')
    .max(32, 'max 32 symbols')
    .required(),
  confirmPassword: yup
    .string()
    .required('confirm your password')
    // oneOf - метод валідації yup-схеми, який дозволяє тільки значення з наведеного масиву
    // ref - метод, який створює посилання на сусіднє за ієрархією поле схеми або його нащадка
    .oneOf([yup.ref('password')], 'confirmation pass must match password'),
  subscriptionType: yup.string().required(),
  isAgreed: yup.boolean().oneOf([true], 'You must agree with the terms'),
});
