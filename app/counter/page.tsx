import Counter from "../../components/Counter";
import Link from "next/link";

export default function CounterPage() {
  return (
    <main>
      <h2>Counter Page</h2>
      <Counter />
      <Link href="/">Back Home</Link>
    </main>
  );
}
