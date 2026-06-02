import LoginForm from '../../components/forms/LoginForm';
import styles from './LoginPage.module.sass';

function LoginPage() {
  return (
    <>
      <h2 className={styles.loginHeading}>Login to your account</h2>
      <LoginForm />
    </>
  );
}

export default LoginPage;
