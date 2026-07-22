export default function Home() {
  return (
    <div className="min-h-screen bg-white text-black">

      <header className="w-full px-8 py-6">
        <div className="text-2xl font-bold">
          Aivis
        </div>
      </header>

      <main>
      <section className="max-w-5xl mx-auto px-6 py-24">
        <h1 className="text-6xl font-bold tracking-tight">
          Turn ambitions into outcomes.
        </h1>

        <p className="mt-6 text-xl text-gray-600 max-w-2xl">
          Aivis helps ambitious people transform their ideas into meaningful
          projects through research-driven insights.
        </p>

        <a 
  href="https://docs.google.com/forms/d/e/1FAIpQLSdKiPNXcmLv-DmHqCbuo6IaAROkniKEfGCgDH9W-kM21jFOVQ/viewform?usp=dialog"
  target="_blank"
  rel="noopener noreferrer"
  className="mt-10 inline-block rounded-full bg-black px-8 py-4 text-white font-medium"
>
  Start the Survey
</a>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-6">
        <div className="border rounded-2xl p-6">
          <h2 className="font-bold text-xl">5 minutes</h2>
          <p className="text-gray-600 mt-2">
            A short survey that respects your time.
          </p>
        </div>

        <div className="border rounded-2xl p-6">
          <h2 className="font-bold text-xl">Confidential</h2>
          <p className="text-gray-600 mt-2">
            Your answers stay private.
          </p>
        </div>

        <div className="border rounded-2xl p-6">
          <h2 className="font-bold text-xl">Beta access</h2>
          <p className="text-gray-600 mt-2">
            Join the first users of Aivis.
          </p>
        </div>
      </section>

            <footer className="text-center py-12 text-gray-500">
        The Founding Team at Aivis
        <br />
        aivis.founders@gmail.com
      </footer>

      </main>

    </div>
  );
}