import Services from '../components/Sections/Services';
import './Services.css';

const ServicesPage = () => {
  return (
    <div className="services-page">
      <div className="container">
        <div className="services-page__header">
          <h1 className="services-page__title">Наши услуги</h1>
          <p className="services-page__description">
            Комплексные решения для вашего бизнеса. От закупки товаров в Китае
            до продажи на российских маркетплейсах.
          </p>
        </div>
      </div>
      <Services showAll />
    </div>
  );
};

export default ServicesPage;
