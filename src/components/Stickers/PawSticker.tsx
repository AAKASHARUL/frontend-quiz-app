const PawSticker = () => {
  return (
    <div className="pointer-events-none absolute left-8 bottom-0 flex flex-col items-start">
      {/* Speech bubble image - positioned above and to the left of paw */}
      <div className="relative mb-2 -ml-8 animate-float">
        <img
          src="/best of luck.png"
          alt="Best of Luck!"
          className="h-16 w-auto drop-shadow-md"
          style={{ fontFamily: '"Kalam", cursive' }}
        />
      </div>

      {/* Paw image - positioned at bottom, centered in lower half */}
      <div className="relative animate-pawpress">
        <img
          src="/paw.gif"
          alt="Paw"
          className="h-28 w-auto drop-shadow-md"
        />
      </div>
    </div>
  )
}

export default PawSticker

