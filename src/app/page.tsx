import Link from "next/link";

export default async function Home() {
  const randomId = Math.random().toString(36).substring(2, 15);

  return (
    <main className="flex justify-center items-center h-screen">
      <p>
        Go to a{" "}
        <Link className="underline" href={`/p/${randomId}`}>
          random payment page
        </Link>
      </p>
    </main>
  );
}
