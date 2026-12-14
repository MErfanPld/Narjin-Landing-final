import { NextRequest, NextResponse } from "next/server";

const UPSTREAM = `${process.env.NARJIN_API_URL ?? "https://api.narjin.ir"}/landing/content`;

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ page: string }> | { page: string } },
) {
  try {
    const params = await Promise.resolve(context.params);
    const page = params.page;
    if (!page) {
      return NextResponse.json({ error: true, message: "page لازم است" }, { status: 400 });
    }
    const response = await fetch(`${UPSTREAM}/${encodeURIComponent(page)}/`, {
      headers: { accept: "application/json" },
      next: { revalidate: 10 },
    });
    const text = await response.text();
    let data: unknown;
    try {
      data = JSON.parse(text);
    } catch {
      return NextResponse.json(
        { error: true, message: "پاسخ نامعتبر از سرور محتوا" },
        { status: 502 },
      );
    }
    return NextResponse.json(data, { status: response.status });
  } catch (err) {
    console.error("content proxy error:", err);
    return NextResponse.json(
      { error: true, message: "اتصال به API محتوا برقرار نشد" },
      { status: 502 },
    );
  }
}
