export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#3c2415]">
      <div className="text-center">
        <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-[#ddd9ce] border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]" />
        <p className="mt-4 text-[#ddd9ce] text-lg">Loading...</p>
      </div>
    </div>
  )
}
