import { ProjectIntro } from "../../components/Projects";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function HuaxinCaseStudy() {
  return (
    <>
      <main className="dd-case">
        <ProjectIntro slug="huaxin" />

      {/* ================= SUMMARY ================= */}

      <section className="py-28">

        <div className="mx-auto max-w-6xl px-8">

          <div className="grid gap-16 lg:grid-cols-[220px_1fr]">

            <div>

              <h2 className="mt-4 text-4xl font-bold">
                工程概況
              </h2>

            </div>

            <div className="space-y-8 text-xl leading-10 text-white/75">

              <p>
                華新麗華高雄離岸風電海底電纜廠，
                為台灣重要能源基礎建設，
                採用大型圓形設備基礎，
                對定位精度、施工效率及混凝土品質皆有極高要求。
              </p>

              <p>
                登鼎導入 SFS 系統模板與精密定位方案，
                有效完成超過 3,200 個定位點施工，
                確保設備安裝精度，同時降低施工誤差與現場調整時間。
              </p>

            </div>

          </div>

        </div>

      </section>      {/* ================= CHALLENGE ================= */}

      <section className="py-24">

        <div className="mx-auto max-w-7xl px-8">

          <div className="mb-12">
            <h2 className="mt-4 text-5xl font-bold">
              現場挑戰
            </h2>

            <p className="mt-4 text-white/60 text-xl">
              大型圓形基礎，超過 3,200 個定位點，同時要求毫米級施工精度。
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-white/10">

            <Image
              src="/projects/Huaxin/case2-challenge.jpg"
              alt="Challenge"
              width={1800}
              height={1000}
              className="w-full"
            />

          </div>

        </div>

      </section>

      {/* ================= SOLUTION ================= */}

      <section className="py-24 bg-[#122a30]">

        <div className="mx-auto max-w-7xl px-8">

          <div className="mb-12">

            <h2 className="mt-4 text-5xl font-bold">
              SFS 解決方案
            </h2>

            <p className="mt-4 text-white/60 text-xl">
              SFS 精密定位治具與模板系統，大幅提升定位效率與施工一致性。
            </p>

          </div>

          <div className="grid gap-12 lg:grid-cols-2 items-center">

            <div>

              <Image
                src="/projects/Huaxin/case2-solution.jpg"
                alt="Solution"
                width={1200}
                height={900}
                className="rounded-3xl border border-white/10"
              />

            </div>

            <div className="space-y-8 text-xl leading-10 text-white/75">

              <p>
                SFS 導入專利定位治具與客製模板，
                使每一個 Anchor Point 均能快速完成定位，
                有效降低人工放樣誤差。
              </p>

              <p>
                配合施工流程規劃，
                可同步進行模板配置、鋼筋施工與定位確認，
                有效縮短施工工期。
              </p>

              <div className="rounded-2xl border border-[#fbec96]/30 bg-[#15353d]/60 p-8">

                <h3 className="mb-5 text-2xl font-semibold text-[#fbec96]">
                  SFS 的應用優勢
                </h3>

                <ul className="space-y-4 text-lg text-white/80">

                  <li>• Precision positioning fixture</li>

                  <li>• Custom modular formwork</li>

                  <li>• Faster installation workflow</li>

                  <li>• Reduced cumulative tolerance</li>

                  <li>• High repeatability</li>

                </ul>

              </div>

            </div>

          </div>

        </div>

      </section>      {/* ================= CONSTRUCTION PROCESS ================= */}

      <section className="py-24">

        <div className="mx-auto max-w-7xl px-8">

          <div className="mb-12">

            <h2 className="mt-4 text-5xl font-bold">
              施工過程
            </h2>

            <p className="mt-4 text-white/60 text-xl">
              精密放樣、定位、模板施工與混凝土澆置，依序完成大型圓形設備基礎。
            </p>

          </div>

          <Image
            src="/projects/Huaxin/case2-process.jpg"
            alt="Construction Process"
            width={1800}
            height={1000}
            className="w-full rounded-3xl border border-white/10"
          />

        </div>

      </section>

      {/* ================= FINAL QUALITY ================= */}

      <section className="py-24 bg-[#122a30]">

        <div className="mx-auto max-w-7xl px-8">

          <div className="mb-12">

            <h2 className="mt-4 text-5xl font-bold">
              成果與品質
            </h2>

            <p className="mt-4 text-white/60 text-xl">
              完成大型圓形設備基礎，提供高精度設備安裝平台。
            </p>

          </div>

          <Image
            src="/projects/Huaxin/case2-quality.jpg"
            alt="Final Quality"
            width={1800}
            height={1000}
            className="w-full rounded-3xl border border-white/10"
          />

        </div>

      </section>      {/* ================= PROJECT HIGHLIGHTS ================= */}

      <section className="py-28">

        <div className="mx-auto max-w-7xl px-8">

          <div className="text-center">

            <h2 className="mt-4 text-5xl font-bold">
              工程重點
            </h2>

          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

            <div className="rounded-3xl border border-white/10 bg-[#15353d]/60 p-10 text-center backdrop-blur">

              <div className="text-6xl font-bold text-[#fbec96]">
                3200+
              </div>

              <p className="mt-4 text-lg text-white/70">
                精密定位點
              </p>

            </div>

            <div className="rounded-3xl border border-white/10 bg-[#15353d]/60 p-10 text-center backdrop-blur">

              <div className="text-6xl font-bold text-[#fbec96]">
                Ø
              </div>

              <p className="mt-4 text-lg text-white/70">
                圓形設備基礎
              </p>

            </div>

            <div className="rounded-3xl border border-white/10 bg-[#15353d]/60 p-10 text-center backdrop-blur">

              <div className="text-6xl font-bold text-[#fbec96]">
                SFS
              </div>

              <p className="mt-4 text-lg text-white/70">
                Precision Fixture System
              </p>

            </div>

            <div className="rounded-3xl border border-white/10 bg-[#15353d]/60 p-10 text-center backdrop-blur">

              <div className="text-6xl font-bold text-[#fbec96]">
                ✓
              </div>

              <p className="mt-4 text-lg text-white/70">
                Completed Successfully
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* ================= FOOTER ================= */}

      <section className="pb-28">

        <div className="mx-auto max-w-7xl px-8">

          <div className="flex flex-col items-center justify-between gap-8 rounded-3xl border border-[#fbec96]/20 bg-[#15353d]/60 px-10 py-12 md:flex-row">

            <div>

              <p className="text-3xl font-bold">
                Explore More Case Studies
              </p>

              <p className="mt-3 text-white/60">
                Discover more SFS applications across residential,
                industrial and infrastructure projects.
              </p>

            </div>

            <Link
              href="/case-study"
              className="dd-btn"
            >
              Back to Case Studies
              <ArrowRight size={20} />
            </Link>

          </div>

        </div>

      </section>

      </main>
    </>
  );
}