import Municipalities from "./municipalities";

export default function Home() {
  return (
    <div className="p-10">
      {/* <div className="text-2xl font-black tracking-wider text-center">
        TNUrban API - (Unofficial)
      </div> */}

      <main>
        <Municipalities />
      </main>
    </div>
  );
}
