import styles from './NotFound.module.sass';

function NotFound() {
  return (
    <>
      <div className={styles.notFound}>404</div>
      <h2 className={styles.heading}>Page not found</h2>
    </>
  );
}

export default NotFound;
