import "./App.css";
import Header from "../src/components/Header"
import CustomerReview from "./components/CustomerReview";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import MediaSection from "./components/MediaSection";
import MediaSection2 from "./components/MediaSection2";

import TopCategories from "./components/TopCategories";
import MediaSectionSlider from "./components/MediaSectionSlider";
import TwoCardsSlider from "./components/TwoCardsSlider";
import 'bootstrap/dist/css/bootstrap.min.css';
import BootstrapTwoCardsCarousel from "./components/TwoCardsBootstrapCarousel";
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import VerifyHotDeals from "./components/VerifyHotDeals";
import PatanjaliSection from "./components/PatanjaliSection";
import AyurvedicMedicineServices from "./components/AyurvedicMedicineServices";
import DiscoverDistributorsInquiries from "./components/DiscoverDistributorsInquiries";


function App() {
  return (
    <>
      <Header/>
      <MediaSection />
      {/* <TwoCardsSlider/> */}
      <BootstrapTwoCardsCarousel/>
      <MediaSection2 />
      <MediaSectionSlider />
      <TopCategories />
      <VerifyHotDeals/>
      <PatanjaliSection/>
      <AyurvedicMedicineServices/>
      <DiscoverDistributorsInquiries/>
      <CustomerReview />
      <FAQ />
      <Footer />
    </>
  );
}

export default App;
