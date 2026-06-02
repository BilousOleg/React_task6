import { NavLink, useLocation } from 'react-router-dom';
import CONSTANTS from '../../constants';
import styles from './Header.module.sass';

const {
  ROUTES: { LOGIN, REGISTER },
} = CONSTANTS;

function Header() {
  const { pathname } = useLocation();

  const isLoginPage = pathname === LOGIN;

  return (
    <header className={styles.header}>
      <h1>squadhelp</h1>
      <NavLink to={isLoginPage ? REGISTER : LOGIN} className={styles.navLink}>
        {isLoginPage ? 'Signup' : 'Login'}
      </NavLink>
    </header>
  );
}

export default Header;
