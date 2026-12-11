import { getDb } from "./mongodb";

export type ClickDoc = {
  _id: string; // 링크 id
  count: number;
  lastClickedAt: Date;
};

const COLLECTION = "clicks";

export async function incrementClick(linkId: string): Promise<number> {
  const db = await getDb();
  const result = await db.collection<ClickDoc>(COLLECTION).findOneAndUpdate(
    { _id: linkId },
    { $inc: { count: 1 }, $set: { lastClickedAt: new Date() } },
    { upsert: true, returnDocument: "after" },
  );
  return result?.count ?? 1;
}

export async function getClickCounts(): Promise<Record<string, number>> {
  const db = await getDb();
  const docs = await db.collection<ClickDoc>(COLLECTION).find().toArray();
  return Object.fromEntries(docs.map((d) => [d._id, d.count]));
}
