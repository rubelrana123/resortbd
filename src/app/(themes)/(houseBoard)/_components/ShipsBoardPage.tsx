import BoardFooter from "./BoardFooter";
import BoardHero from "./BoardHero";
import BoardNavbar from "./BoardNavbar";
import BoardOffersSlider from "./BoardOffersSlider";
import BoardPackageSlider from "./BoardPackageSlider";
import BoardPromoBanner from "./BoardPromoBanner";
import BoardStatsBar from "./BoardStatsBar";
import {
  popularBoats,
  popularPackages,
  specialBoatOffers,
} from "./boardData";

export default function ShipsBoardPage() {
  return (
    <main className="min-h-screen bg-[var(--board-page)]">
      <BoardNavbar />
      <BoardHero />

      <BoardPackageSlider
        title="Popular Boat"
        highlight="Packages"
        items={popularPackages}
      />

      <BoardOffersSlider
        title="Enjoy Special"
        highlight="Boat Offers"
        items={specialBoatOffers}
      />

      <BoardPromoBanner />

      <BoardOffersSlider
        title="Popular Boats"
        highlight="For You"
        subtitle="Top-rated boats loved by travelers across Bangladesh."
        items={popularBoats}
      />

      <BoardStatsBar />
      <BoardFooter />
    </main>
  );
}
