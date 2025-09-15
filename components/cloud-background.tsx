"use client"

export default function CloudBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Animated Clouds */}
      <div className="absolute top-20 animate-drift opacity-80">
        <div className="w-32 h-16 bg-white rounded-full relative">
          <div className="absolute -top-4 left-4 w-20 h-12 bg-white rounded-full"></div>
          <div className="absolute -top-2 right-4 w-16 h-10 bg-white rounded-full"></div>
        </div>
      </div>

      <div className="absolute top-40 animate-drift-slow opacity-60" style={{ animationDelay: "-10s" }}>
        <div className="w-40 h-20 bg-white rounded-full relative">
          <div className="absolute -top-6 left-6 w-24 h-16 bg-white rounded-full"></div>
          <div className="absolute -top-4 right-6 w-20 h-12 bg-white rounded-full"></div>
        </div>
      </div>

      <div className="absolute top-60 animate-drift opacity-70" style={{ animationDelay: "-5s" }}>
        <div className="w-28 h-14 bg-white rounded-full relative">
          <div className="absolute -top-3 left-3 w-18 h-10 bg-white rounded-full"></div>
          <div className="absolute -top-2 right-3 w-14 h-8 bg-white rounded-full"></div>
        </div>
      </div>

      <div className="absolute top-80 animate-drift-slow opacity-50" style={{ animationDelay: "-15s" }}>
        <div className="w-36 h-18 bg-white rounded-full relative">
          <div className="absolute -top-5 left-5 w-22 h-14 bg-white rounded-full"></div>
          <div className="absolute -top-3 right-5 w-18 h-10 bg-white rounded-full"></div>
        </div>
      </div>
    </div>
  )
}
