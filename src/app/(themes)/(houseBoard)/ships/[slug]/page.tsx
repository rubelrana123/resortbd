import { notFound } from "next/navigation";
import ShipDetailPage from "../../_components/ShipDetailPage";
import { getTripDetail } from "../../_components/boardData";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const trip = getTripDetail(slug);

  if (!trip) {
    notFound();
  }

  return <ShipDetailPage trip={trip} />;
}
