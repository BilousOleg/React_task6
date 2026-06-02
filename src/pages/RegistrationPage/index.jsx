import RegistrationForm from '../../components/forms/RegistrationForm';
import styles from './RegistrationPage.module.sass';

function RegistrationPage() {
  return (
    <>
      <div className={styles.infoWrapper}>
        <h2 className={styles.registerHeading}>Create an account</h2>
        <p className={styles.registerInfo}>
          We always keep your name and email address private.
        </p>
      </div>

      <RegistrationForm />
    </>
  );
}

export default RegistrationPage;
