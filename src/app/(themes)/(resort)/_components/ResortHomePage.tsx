import BoardFooter from "../../(houseBoard)/_components/BoardFooter";
import PopularDestinationsSlider from "./PopularDestinationsSlider";
import ResortHero from "./ResortHero";
import ResortNavbar from "./ResortNavbar";
import ResortOffersSlider from "./ResortOffersSlider";
 
import { popularResorts, specialOffers } from "./resortData";
import WhyBookWithUs from "./whyBookWithUs";

export default function ResortPage() {
  return (
    <div>

   
    <main className="min-h-screen bg-(--resort-page)">
      <ResortNavbar />
      <ResortHero />
 
      <ResortOffersSlider
        title="Enjoy Special"
        highlight="Resort Offers"
        items={specialOffers}
      />
<WhyBookWithUs />
      <ResortOffersSlider
        title="Popular Resorts"
        highlight="For You"
        subtitle="Handpicked stays loved by travelers across Bangladesh."
        items={popularResorts}
        viewAllHref="/resort-popular"
      />

      <PopularDestinationsSlider />
      <BoardFooter />
      </main>
         
    </div>
  );
}
