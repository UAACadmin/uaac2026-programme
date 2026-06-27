export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8f8f6]">

      {/* Header */}

      <header className="border-b border-gray-200 bg-white">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-6 py-8 lg:flex-row">

          <img
            src="/Logo_UAAC.svg"
            alt="UAAC-AAUC"
            className="h-20 w-auto"
          />

          <div className="text-center">

            <h1 className="text-4xl font-bold text-[#7A003C]">
              UAAC–AAUC Annual Conference
            </h1>

            <p className="mt-3 text-xl text-gray-700">
              October 13–15, 2026
            </p>

            <p className="text-gray-600">
              Concordia University • Montréal
            </p>

          </div>

          <img
            src="/Logo_Concordia.svg"
            alt="Concordia University"
            className="h-20 w-auto"
          />

        </div>

      </header>

      {/* Navigation */}

      <nav className="border-b bg-white">

        <div className="mx-auto flex max-w-7xl">

          <button className="border-b-4 border-[#7A003C] px-8 py-4 font-semibold text-[#7A003C]">
            Schedule
          </button>

          <button className="px-8 py-4 text-gray-600 hover:text-[#7A003C]">
            Search
          </button>

        </div>

      </nav>

      {/* Content */}

      <section className="mx-auto max-w-7xl p-8">

        <div className="rounded-xl bg-white p-10 shadow">

          <h2 className="mb-4 text-3xl font-bold text-[#7A003C]">
            Conference Programme
          </h2>

          <p className="text-gray-600">
            Browse the preliminary programme for the UAAC–AAUC Annual Conference 2026.
            Session information will update automatically as the conference schedule
            is finalized.
          </p>

        </div>

      </section>

    </main>
  );
}