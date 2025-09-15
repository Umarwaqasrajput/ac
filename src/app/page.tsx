// Save this file as pages/index.jsx (for Next.js Pages Router).
// This is a simple, responsive front page with an image. Replace the image path below with your own.

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-red-900 p-6">
      <div className="max-w-3xl w-full bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center gap-4">
        <h1 className="text-3xl font-semibold">Welcome to Next.js 15 project</h1>
        <p className="text-white-700">.</p>

        {/*
          To use a local image: put the image file at public/images/hero.jpg and keep the src below as /images/hero.jpg.
          Or use an external URL like: src="https://images.unsplash.com/photo-..."
        */}

        <div className="w-40 flex justify-center">
          <img
            src="/ac.jpg" /* change this to your image path or URL */
            alt="Hero"
            className="w-full max-w-md rounded-xl object-cover shadow-md"
            loading="lazy"
          />
        </div>

        <div className="w-full flex justify-center">
          <button className="mt-4 px-4 py-2 rounded-lg bg-blue-600 text-blue hover:bg-blue-700 transition">
            Get started
          </button>
        </div>

        <p className="text-sm text-green-900">Umar Waqas Rajput</p>
      </div>
    </main>
  )
}
