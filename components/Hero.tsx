import Image from "next/image";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div>
          <span className="inline-block px-4 py-2 rounded-full bg-indigo-100 text-indigo-600 font-medium">
            Creative Digital Agency
          </span>

          <h1 className="mt-6 text-5xl md:text-6xl font-extrabold leading-tight text-gray-900">
            We Build
            <span className="text-indigo-600"> Digital Experiences</span>
          </h1>

          <p className="mt-6 text-lg text-gray-600 leading-8">
            We design beautiful user experiences, build modern websites, and
            help brands grow through creativity and technology.
          </p>

          <div className="mt-10 flex gap-4">
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-xl transition duration-300">
              Get Started
            </button>

            <button className="border border-gray-300 hover:border-indigo-600 hover:text-indigo-600 px-8 py-4 rounded-xl transition duration-300">
              View Portfolio
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex justify-center">
          <Image
            src="/images/hero.png"
            alt="Hero Illustration"
            width={650}
            height={550}
            priority
            className="w-full max-w-xl h-auto"
          />
        </div>

      </div>
    </section>
  );
}