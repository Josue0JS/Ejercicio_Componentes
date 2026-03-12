import Header from "../components/Header";
import CardsContainer from "../components/CardsContainer";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <div className="app-container">
      <Header />
      <div className="main-box">
        <CardsContainer />
        <Footer />
      </div>
    </div>
  );
};

export default Home;