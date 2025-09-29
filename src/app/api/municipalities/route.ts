import { NextResponse } from "next/server";
import * as cheerio from "cheerio";
import { getMunicipalities } from "@/service/tnurban";

export async function GET() {
  const municipalities = await getMunicipalities();

  const html = await municipalities.text();

  if (!html) {
    return NextResponse.json({ error: "No data found" }, { status: 404 });
  }

  const $ = cheerio.load(html);

  const optionElements = $(
    'select[name="ctl00$PageContent$drporg"] option'
  ).toArray();
  const ulb = optionElements
    .map((opt) => {
      const value = $(opt).attr("value") ?? "";
      const text = $(opt).text().trim();
      return { value, text };
    })
    .filter(
      (o) =>
        o.text && o.value && o.text !== "--Select--" && o.value !== "--Select--"
    );

  return NextResponse.json({ ulb });
}
