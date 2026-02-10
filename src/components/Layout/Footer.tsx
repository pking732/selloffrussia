import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Hash } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const navItems = [
    { path: '/', label: 'Главная' },
    { path: '/services', label: 'Услуги' },
    { path: '/about', label: 'О компании' },
    { path: '/portfolio', label: 'Портфолио' },
    { path: '/contacts', label: 'Контакты' },
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__content">
          <div className="footer__section">
            <h3 className="footer__title">ПродажOFF</h3>
            <p className="footer__description">
              Оптово-розничные поставки из Китая. Электроника, одежда, косметика
              и многое другое.
            </p>
          </div>

          <div className="footer__section">
            <h4 className="footer__subtitle">Навигация</h4>
            <nav aria-label="Футер навигация">
              <ul className="footer__nav-list">
                {navItems.map((item) => (
                  <li key={item.path}>
                    <Link to={item.path} className="footer__nav-link">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="footer__section">
            <h4 className="footer__subtitle">Контакты</h4>
            <ul className="footer__contact-list">
              <li className="footer__contact-item">
                <Phone size={18} aria-hidden="true" />
                <a href="tel:+79162158072" className="footer__contact-link">
                  +7 (916) 215-80-72
                </a>
              </li>
              <li className="footer__contact-item">
                <Mail size={18} aria-hidden="true" />
                <a
                  href="mailto:selloffrussia@gmail.com"
                  className="footer__contact-link"
                >
                  selloffrussia@gmail.com
                </a>
              </li>
              <li className="footer__contact-item">
                <MapPin size={18} aria-hidden="true" />
                <span className="footer__contact-text">
                  г. Саратов
                </span>
              </li>
              <li className="footer__contact-item">
                <Hash size={18} aria-hidden="true" />
                <span className="footer__contact-text">
                  ИНН: 645116646884
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            © {currentYear} ПродажOFF. Все права защищены.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
