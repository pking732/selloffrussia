import Hero from '../components/Sections/Hero';
import Services from '../components/Sections/Services';
import Advantages from '../components/Sections/Advantages';
import AiAutomation from '../components/Sections/AiAutomation';
import './Home.css';

const Home = () => {
  return (
    <>
      <Hero />
      <Services limit={3} />
      <Advantages />
      <AiAutomation />
    </>
  );
};

export default Home;
