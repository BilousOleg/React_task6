import { NavLink, useLocation } from 'react-router-dom';
import CONSTANTS from '../../constants';

const {
  ROUTES: { LOGIN, REGISTER },
} = CONSTANTS;

function Header() {
  const { pathname } = useLocation();

  // Для випадку з двома варіантами кр
  const isLoginPage = pathname === LOGIN;

  return (
    <header>
      <h1>squadhelp</h1>
      <NavLink to={isLoginPage ? REGISTER : LOGIN}>
        {isLoginPage ? 'Register' : 'Login'}
      </NavLink>
    </header>
  );
}

export default Header;
