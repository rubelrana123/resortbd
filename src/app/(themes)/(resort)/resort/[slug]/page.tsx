import { notFound } from "next/navigation";
import ResortDetailPage from "../../_components/ResortDetailPage";
import { getResortDetail } from "../../_components/resortData";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const resort = getResortDetail(slug);

  if (!resort) {
    notFound();
  }

  return <ResortDetailPage resort={resort} />;
}
