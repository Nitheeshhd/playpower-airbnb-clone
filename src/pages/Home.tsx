import Header from "../components/Header/Header";
import PropertyDetails from "../components/PropertyDetails/PropertyDetails";
import HeroGallery from "../components/HeroGallery/HeroGallery";
import HostInfo from "../components/HostInfo/HostInfo";
import Description from "../components/Description/Description";
import SleepingArrangement from "../components/SleepingArrangement/SleepingArrangement";
import Amenities from "../components/Amenities/Amenities";
import Reviews from "../components/Reviews/Reviews";
import BookingCard from "../components/BookingCard/BookingCard";
import Footer from "../components/Footer/Footer";

const Home = () => {
  return (
    <>
      <Header />

      <HeroGallery />

      <PropertyDetails />

      <main className="mx-auto mt-10 max-w-7xl px-8">

        <div className="grid grid-cols-3 gap-16">

          <div className="col-span-2 space-y-10">

            <HostInfo />

            <Description />

            <SleepingArrangement />

            <Amenities />

            <Reviews />

          </div>

          <div>

            <BookingCard />

          </div>

        </div>

      </main>

      <Footer />

    </>
  );
};

export default Home;
