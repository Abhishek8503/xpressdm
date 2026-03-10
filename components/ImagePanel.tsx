import Image from "next/image";

export function ImagePanel() {
  return (
    <div className="hidden lg:flex flex-1 items-center justify-center">
      <div className="relative w-full max-w-[520px]" style={{ aspectRatio: "694 / 727" }}>
        
        {/* Gradient background box */}
        <div
          className="absolute inset-0 rounded-3xl"
          style={{
            background: "linear-gradient(135deg, #D16EFF 0%, #FF7549 100%)",
            width: '85%'
          }}
        />

        {/* SVG overflows outside the gradient box */}
        <div className="absolute inset-0 overflow-visible">
          <Image
            src="/assets/man-with-phone.svg"
            alt="Happy person using XpressDM on their phone"
            width={694}
            height={727}
            className="absolute w-[115%] h-[115%] object-contain"
            style={{ top: "-7%", left: "-3%" }}
            priority
          />
        </div>

      </div>
    </div>
  );
}