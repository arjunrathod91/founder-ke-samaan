
import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="overflow-hidden bg-[#FFD83D]">
      <div className="mx-auto grid max-w-[1600px] items-center gap-8 px-5 py-12 sm:px-6 sm:py-14 lg:min-h-[690px] lg:grid-cols-[1.05fr_0.95fr] lg:gap-4 lg:px-10 lg:py-10 xl:px-12 2xl:px-16">

        {/* Left content */}
        <div className="relative z-10 min-w-0">
          <h1 className="font-bricolage text-[clamp(4.5rem,8.5vw,9rem)] font-bold leading-[0.95] tracking-tighter text-[#17130F]">
            Founder ke
            <br />
            Samaan.
          </h1>

          <p className="mt-5 font-hind text-3xl font-extrabold leading-tight text-[#DF251D] sm:text-4xl lg:text-5xl">
            फाउंडर के सामान
          </p>

          <p className="mt-7 max-w-[720px] font-hind text-xl font-semibold leading-relaxed text-[#17130F] sm:text-2xl lg:text-[34px] lg:leading-[1.35]">
            Wear what you&apos;re building. Tee, cap, bag, sticker
            <br className="hidden xl:block" />
            aur NFC card, sab ek jagah.
          </p>

          {/* CTA buttons */}
          <div className="mt-10 flex flex-wrap gap-5">
            <Link
              href="#waitlist"
              className="rounded-full border-[3px] border-[#17130F] bg-[#DF251D] px-8 py-4 font-hind text-lg font-extrabold text-white shadow-[5px_5px_0_#17130F] transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none sm:text-xl"
            >
              Pehle 100 mein aao
            </Link>

            <Link
              href="#products"
              className="rounded-full border-[3px] border-[#17130F] bg-[#2855D9] px-8 py-4 font-hind text-lg font-extrabold text-white shadow-[5px_5px_0_#17130F] transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none sm:text-xl"
            >
              Kya milega?
            </Link>
          </div>
        </div>

        {/* Right hero image */}
        <div className="relative mx-auto mt-8 w-full min-w-0 max-w-[836px] lg:mt-0 lg:ml-auto">
          <Image
            src="/images/founder-ke-samaan-home-hero-page-new-right-div.png"
            alt="Founder Ke Samaan community noticeboard illustration"
            width={836}
            height={369}
            priority
            className="h-auto w-full object-contain"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

      </div>
    </section>
  );
}
