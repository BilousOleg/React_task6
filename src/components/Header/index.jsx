import { NavLink, useLocation } from 'react-router-dom';
import styles from './Header.module.sass';
import CONSTANTS from '../../constants';

const {
  ROUTES: { LOGIN, REGISTER },
} = CONSTANTS;

function Header() {
  const { pathname } = useLocation();

  const isRegisterPage = pathname === REGISTER;

  return (
    <header className={styles.header}>
      <h1>squadhelp</h1>
      <NavLink
        to={isRegisterPage ? LOGIN : REGISTER}
        className={styles.navLink}
      >
        {isRegisterPage ? 'Login' : 'Signup'}
      </NavLink>
    </header>
  );
}

export default Header;
