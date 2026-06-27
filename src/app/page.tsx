import Image from "next/image";

export default function Header() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-6 py-8 lg:flex-row">

        <Image
          src="/UAAC_logo.svg"
          alt="UAAC-AAUC"
          width={230}
          height={70}
          priority
        />

        <div className="text-center">

          <h1 className="text-4xl font-bold text-[#8A1538]">
            UAAC–AAUC Annual Conference
          </h1>

          <p className="mt-2 text-xl text-gray-700">
            October 13–15, 2026
          </p>

          <p className="text-gray-600">
            Concordia University • Montréal
          </p>

        </div>

        <Image
          src="/concordia-logo.png"
          alt="Concordia University"
          width={230}
          height={70}
        />

      </div>
    </header>
  );
}