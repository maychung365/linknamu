import { MongoClient, type Db } from "mongodb";

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || "linknamu";

// 개발 모드에서는 파일을 고칠 때마다 모듈이 다시 불려 연결이 계속 늘어나므로,
// 전역 변수에 연결을 하나만 보관해 재사용합니다.
const globalForMongo = globalThis as unknown as {
  _mongoClientPromise?: Promise<MongoClient>;
};

export function isMongoConfigured(): boolean {
  return Boolean(uri);
}

export async function getDb(): Promise<Db> {
  if (!uri) {
    throw new Error("MONGODB_URI 환경 변수가 설정되지 않았습니다. .env.local을 확인하세요.");
  }
  if (!globalForMongo._mongoClientPromise) {
    globalForMongo._mongoClientPromise = new MongoClient(uri).connect().catch((err) => {
      // 연결에 실패하면 다음 요청에서 다시 시도할 수 있도록 비워둡니다.
      globalForMongo._mongoClientPromise = undefined;
      throw err;
    });
  }
  const client = await globalForMongo._mongoClientPromise;
  return client.db(dbName);
}
