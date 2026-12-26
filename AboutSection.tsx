import { PRINCIPLES } from '../data/portfolio';

export function AboutSection() {
  return (
    <section id="about" className="bg-white py-20 sm:py-24 border-b border-[#e2e9f2]">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left editorial column */}
          <div className="lg:col-span-7">
            <p className="text-[13px] font-semibold text-[#1d63d0] mb-3">Who we are</p>
            <h2 className="font-display font-bold text-[clamp(1.85rem,3.4vw,2.65rem)] leading-[1.14] tracking-[-0.03em] text-[#0f1f35] text-balance">
              One group. Multiple business possibilities.
            </h2>
            <p className="mt-5 max-w-[62ch] text-[16px] leading-[1.7] text-[#52647c]">
              Trivanta Global is the parent-company vision behind a growing portfolio of
              independent brands and ventures. Each business focuses on its own market while
              sharing a commitment to quality, progress and customer value.
            </p>

            {/* Hairline-divided principles grid — zero thick left accent borders */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-7">
              {PRINCIPLES.map((principle, idx) => (
                <div
                  key={principle.title}
                  className="pt-4 border-t border-[#d8e2ee]"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="text-[12px] font-semibold text-[#1d63d0] tabular-nums">
                      0{idx + 1}
                    </span>
                    <h3 className="font-display font-bold text-[15px] text-[#0f1f35]">
                      {principle.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 pl-7 text-[14px] text-[#52647c]">
                    {principle.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right philosophy statement */}
          <div className="lg:col-span-5 lg:mt-4">
            <div className="rounded-xl bg-[#f4f7fb] border border-[#e2e9f2] p-8 sm:p-10">
              <p className="text-[13px] font-semibold text-[#1d63d0]">Our philosophy</p>

              <blockquote className="mt-6 font-display font-bold text-[24px] sm:text-[27px] leading-[1.32] tracking-[-0.025em] text-[#0f1f35] text-balance">
                “Helping businesses grow through innovative solutions.”
              </blockquote>

              <div className="mt-8 pt-5 border-t border-[#dce4ee] flex items-center justify-between text-[13px] text-[#52647c]">
                <span>Guiding purpose</span>
                <span>Trivanta Global</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
