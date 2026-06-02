import {
  Navigate,
  Route,
  BrowserRouter as Router,
  Routes,
} from 'react-router-dom';
import Header from './components/Header';
import RegistrationPage from './pages/RegistrationPage';
import LoginPage from './pages/LoginPage';
import NotFound from './pages/NotFound';
import CONSTANTS from './constants';
import styles from './App.module.sass';

const {
  ROUTES: { LOGIN, REGISTER },
} = CONSTANTS;

function App() {
  return (
    <Router>
      <div className={styles.appWrapper}>
        <Header />
        <main className={styles.main}>
          <Routes>
            {/* Оскільки домашньої сторінки у макеті не наведено, рероут на реєстрацію */}
            <Route index path="/" element={<Navigate to={REGISTER} />} />
            <Route path={REGISTER} element={<RegistrationPage />} />
            <Route path={LOGIN} element={<LoginPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;

