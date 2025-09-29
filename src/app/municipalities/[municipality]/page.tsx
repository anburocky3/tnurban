import MunicipalityWard from "./ward";

export default async function MunicipalityWardPage({
  params,
}: {
  params: Promise<{ municipality: string }>;
}) {
  const { municipality } = await params;

  return (
    <div className="text-center p-10">
      <MunicipalityWard municipality={municipality} />
    </div>
  );
}
