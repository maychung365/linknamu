import { NextResponse } from "next/server";
import { profile } from "@/data/profile";
import { incrementClick } from "@/lib/clicks";
import { isMongoConfigured } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

const knownLinkIds = new Set(profile.links.map((l) => l.id));

// POST /api/clicks/:id → 해당 링크의 클릭 수를 1 올립니다.
export async function POST(_req: Request, { params }: { params: { id: string } }) {
  // 등록된 링크만 기록해, 아무 id로나 DB에 문서가 쌓이는 것을 막습니다.
  if (!knownLinkIds.has(params.id)) {
    return NextResponse.json({ error: "알 수 없는 링크입니다." }, { status: 404 });
  }
  if (!isMongoConfigured()) {
    return NextResponse.json({ error: "클릭 수 저장소가 설정되지 않았습니다." }, { status: 503 });
  }
  try {
    const count = await incrementClick(params.id);
    return NextResponse.json({ id: params.id, count });
  } catch (err) {
    console.error("[clicks] 기록 실패:", err);
    return NextResponse.json({ error: "클릭 수를 기록하지 못했습니다." }, { status: 500 });
  }
}
