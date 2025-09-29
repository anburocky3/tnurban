import { NextResponse } from "next/server";
import * as cheerio from "cheerio";
import { getMunicipalities } from "@/service/tnurban";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ municipality: string }> }
) {
  const { municipality } = await params;

  if (!municipality) {
    return NextResponse.json({ error: "Incorrect params" }, { status: 500 });
  }

  const municipalityNo = parseInt(municipality);

  const response = await getMunicipalities(municipalityNo);

  const html = await response.text();

  console.log(html);

  if (!html) {
    return NextResponse.json({ error: "No data found" }, { status: 404 });
  }

  const $ = cheerio.load(html);

  const optionElements = $(
    'select[name="ctl00$PageContent$drpward"] option'
  ).toArray();
  const wards = optionElements
    .map((opt) => {
      const value = $(opt).attr("value") ?? "";
      const text = $(opt).text().trim();
      return { value, text };
    })
    .filter(
      (o) =>
        o.text && o.value && o.text !== "--Select--" && o.value !== "--Select--"
    );

  return NextResponse.json({ wards });
  // return NextResponse.json({ error: "Not implemented" });
}
