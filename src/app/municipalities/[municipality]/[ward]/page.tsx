import StreetListPage from "./streets";

export default async function MunicipalityWardStreetPage({
  params,
}: {
  params: Promise<{ municipality: string; ward: string }>;
}) {
  const { municipality, ward } = await params;

  return (
    <div className="text-center p-10">
      <StreetListPage municipality={municipality} ward={ward} />
    </div>
  );
}
