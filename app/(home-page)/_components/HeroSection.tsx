"use client";

import Link from "next/link";

import Button from "@/components/ui/Button";
import ScrollLink from "@/components/ui/ScrollLink";
import LayoutWrapper from "@/components/layouts/LayoutWrapper";
import GradientText from "@/components/shared/GradientText";

export default function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden lg:flex lg:min-h-screen lg:items-center"
    >
      <div className="relative h-[45vh] w-full lg:absolute lg:inset-0 lg:-z-10 lg:h-auto">
        <video
          src="/video/hero.webm"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, transparent 15%, black 90%, black 100%), " +
              "linear-gradient(to bottom, transparent 0%, black 20%, black 80%, transparent 100%)",
            WebkitMaskComposite: "source-in",
            maskImage:
              "linear-gradient(to right, transparent 0%, transparent 15%, black 90%, black 100%), " +
              "linear-gradient(to bottom, transparent 0%, black 20%, black 70%, transparent 100%)",
            maskComposite: "intersect",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-background/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />
      </div>

      <div className="relative w-full py-8 lg:pt-28 xl:pt-32">
        <LayoutWrapper>
          <div className="max-w-2xl">
            <h1 className="text-balance text-[2.25rem] font-creato font-normal leading-[1.1] tracking-tight sm:text-5xl md:text-6xl lg:text-[4.75rem] lg:leading-[1.08]">
              <GradientText className="whitespace-nowrap font-creato">
                Frontier Intelligence.
              </GradientText>
              <br />
              Global Scale.
            </h1>

            <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-muted md:text-[18px]">
              A pioneering frontier artificial intelligence at a global scale,
              delivering certified, multimodal, state-of-the-art research into a
              product.
            </p>

            <div className="mt-9 flex flex-col items-stretch gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
              <Button
                as={ScrollLink}
                variant="subtle"
                to="research"
                className="w-full sm:w-auto"
              >
                Explore the Research
              </Button>
              <Button
                as={Link}
                variant="outline"
                href="/careers"
                className="w-full sm:w-auto"
              >
                View Careers
              </Button>
            </div>
          </div>
        </LayoutWrapper>
      </div>
    </section>
  );
}
