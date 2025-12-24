export default function RatingCircles() {
  return (
    <div className="relative w-full h-72">
      <div className="absolute top-6 left-10 w-25 h-25 rounded-full bg-[#7C7FEA] flex flex-col items-center justify-center text-white shadow-lg z-10">
        <span className="text-xl font-bold">85%</span>
        <span className="text-sm">Hygiene</span>
        <div className="absolute inset-[-6px] rounded-full border border-[#7C7FEA]" />
      </div>

      <div className="absolute bottom-4 left-0 w-30 h-30 rounded-full bg-[#3FC1DC] flex flex-col items-center justify-center text-white shadow-lg z-10">
        <span className="text-xl font-bold">92%</span>
        <span className="text-sm">Packaging</span>
        <div className="absolute inset-[-6px] rounded-full border border-[#3FC1DC]" />
      </div>

      <div className="absolute top-15 left-28 w-36 h-36 rounded-full bg-[#FFAE4C] flex flex-col items-center justify-center text-white shadow-xl z-20">
        <span className="text-3xl font-bold">85%</span>
        <span className="text-sm tracking-wide">Food Taste</span>
        <div className="absolute inset-[-8px] rounded-full border border-[#FFAE4C]" />
      </div>
    </div>
  );
}
