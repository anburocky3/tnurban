import { NextResponse } from "next/server";
import * as cheerio from "cheerio";
import { getMunicipalitiesByWard } from "@/service/tnurban";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ ward: string }> }
) {
  const { ward } = await params;

  if (!ward) {
    return NextResponse.json({ error: "Incorrect params" }, { status: 500 });
  }

  const wardNo = parseInt(ward);

  const response = await getMunicipalitiesByWard(wardNo);

  const html = await response.text();

  // console.log(html);

  if (!html) {
    return NextResponse.json({ error: "No data found" }, { status: 404 });
  }

  const $ = cheerio.load(html);

  const optionElements = $(
    'select[name="ctl00$PageContent$drpstreet"] option'
  ).toArray();
  const streets = optionElements
    .map((opt) => {
      const value = $(opt).attr("value") ?? "";
      const text = $(opt).text().trim();
      return { value, text };
    })
    .filter(
      (o) =>
        o.text && o.value && o.text !== "--Select--" && o.value !== "--Select--"
    );

  return NextResponse.json({ streets });
  // return NextResponse.json({ error: "Not implemented" });
}
