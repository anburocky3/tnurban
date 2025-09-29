"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Municipality = {
  value: string;
  text: string;
};

export default function Municipalities() {
  const [municipalities, setMunicipalities] = useState<Municipality[]>([]);

  useEffect(() => {
    const fetchMunicipalities = async () => {
      const response = await fetch("/api/municipalities");
      const data = await response.json();
      setMunicipalities(data.ulb);
    };
    fetchMunicipalities();
  }, []);

  return (
    <div className="text-center">
      <h1 className="text-2xl font-bold mb-4">Select Your Municipality</h1>
      <div className="grid grid-cols-8 gap-5">
        {municipalities &&
          municipalities.map((municipality) => (
            <div
              key={municipality.value}
              className="bg-gradient-to-tr  from-blue-50 to-indigo-50 p-10 rounded-md w-auto text-blue-900 font-semibold flex items-center justify-center"
            >
              <Link href={`/municipalities/${municipality.value}`}>
                {municipality.text
                  .replace("MUNICIPALITY", "")
                  .replace("MUNICIPAL CORPORATION", "")}
              </Link>
            </div>
          ))}
      </div>
    </div>
  );
}
