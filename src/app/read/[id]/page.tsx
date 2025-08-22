// app/read/[id]/page.tsx
import ReaderClient from "./reader-client";

export default async function ReadPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params; // ✅ await it
  return <ReaderClient id={id} />;
}
