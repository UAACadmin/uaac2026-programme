import Image from "next/image";

export default function Header() {
  return (
    <header className="w-full border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-8 md:flex-row">

        {/* UAAC Logo */}
        <Image
          src="/UAAC_Logo.svg"
          alt="UAAC-AAUC"
          width={240}
          height={80}
          priority
        />

        {/* Conference Title */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-[#7A003C]">
            UAAC–AAUC Annual Conference 2026
          </h1>

          <p className="mt-2 text-lg text-gray-700">
            October 13–15, 2026
          </p>

          <p className="text-gray-600">
            Concordia University • Montréal
          </p>
        </div>

        {/* Concordia Logo */}
        <Image
          src="/Concordia_Logo.png"
          alt="Concordia University"
          width={220}
          height={70}
        />
      </div>
    </header>
  );
}