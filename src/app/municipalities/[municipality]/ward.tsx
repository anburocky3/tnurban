"use client";

import { MaterialSymbolsArrowBack } from "@/components/icons/GoBackIcon";
import Link from "next/link";
import { useEffect, useState } from "react";

type MunicipalityWard = {
  value: string;
  text: string;
};

export default function MunicipalityWard({
  municipality,
}: {
  municipality: string;
}) {
  const [ward, setWard] = useState<MunicipalityWard[]>([]);

  useEffect(() => {
    const fetchward = async () => {
      const response = await fetch(`/api/municipalities/${municipality}`);
      const data = await response.json();
      setWard(data.wards);
    };
    fetchward();
  }, [municipality]);

  return (
    <div className="text-center">
      <div className="flex justify-center items-center space-x-4  mb-4">
        <Link href={`/`} className="">
          <MaterialSymbolsArrowBack className="w-6 h-6" />
        </Link>
        <h1 className="text-2xl font-bold">Select Your ward</h1>
      </div>
      {ward && (
        <div className="bg-green-50 text-green-800 border border-green-100 font-semibold py-2 px-4 rounded mb-4">
          Found {ward.length} wards inside this municipality!
        </div>
      )}
      <div className="grid grid-cols-5 gap-5">
        {ward &&
          ward.map((ward) => (
            <div
              key={ward.value}
              className="font-semibold bg-white px-4 py-2 rounded text-blue-950 w-full"
            >
              <Link href={`/municipalities/${municipality}/${ward.value}`}>
                {ward.text
                  .replace("MUNICIPALITY", "")
                  .replace("MUNICIPAL CORPORATION", "")}
              </Link>
            </div>
          ))}
      </div>
    </div>
  );
}
