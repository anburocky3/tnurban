"use client";

import { MaterialSymbolsArrowBack } from "@/components/icons/GoBackIcon";
import Link from "next/link";
import { useEffect, useState } from "react";

type MunicipalityWard = {
  value: string;
  text: string;
};

export default function StreetListPage({
  municipality,
  ward,
}: {
  municipality: string;
  ward: string;
}) {
  const [street, setStreet] = useState<MunicipalityWard[]>([]);

  console.log(municipality, ward);

  useEffect(() => {
    const fetchstreet = async () => {
      const response = await fetch(
        `/api/municipalities/${municipality}/${ward}`
      );
      const data = await response.json();
      setStreet(data.streets);
    };
    fetchstreet();
  }, [municipality, ward]);

  return (
    <div className="text-center">
      <div className="flex justify-center items-center space-x-4  mb-4">
        <Link href={`/municipalities/${municipality}`} className="">
          <MaterialSymbolsArrowBack className="w-6 h-6" />
        </Link>
        <h1 className="text-2xl font-bold">Select Your street</h1>
      </div>
      {street && (
        <div className="bg-green-50 text-green-800 border border-green-100 font-semibold py-2 px-4 rounded mb-4">
          Found {street.length} streets inside {ward} ward!
        </div>
      )}
      <div className="grid grid-cols-2 gap-5">
        {street &&
          street.map((street) => (
            <div
              key={street.value}
              className="font-semibold bg-white px-4 py-2 rounded text-blue-950 w-full"
            >
              {street.text
                .replace("MUNICIPALITY", "")
                .replace("MUNICIPAL CORPORATION", "")}
            </div>
          ))}
      </div>
    </div>
  );
}
