import { NextResponse } from "next/server";
import { profile } from "@/data/profile";
import { getClickCounts } from "@/lib/clicks";
import { isMongoConfigured } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

// GET /api/clicks → 링크별 클릭 수 목록
export async function GET() {
  if (!isMongoConfigured()) {
    return NextResponse.json({ error: "클릭 수 저장소가 설정되지 않았습니다." }, { status: 503 });
  }
  try {
    const counts = await getClickCounts();
    const links = profile.links.map((l) => ({ id: l.id, title: l.title, clicks: counts[l.id] ?? 0 }));
    return NextResponse.json({ links });
  } catch (err) {
    console.error("[clicks] 조회 실패:", err);
    return NextResponse.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 500 });
  }
}
