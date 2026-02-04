import List from "../../components/List";
import Link from "next/link";

export default function ListPage() {
  return (
    <main>
      <h2>List Page</h2>
      <List />
      <Link href="/">Back Home</Link>
    </main>
  );
}
