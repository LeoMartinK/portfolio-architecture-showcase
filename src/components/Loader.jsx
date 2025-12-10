import React from 'react'

export default function Loader() {
  return (
    <div className="flex items-center justify-center min-h-[50vh]">
      <div className="animate-spin rounded-full h-20 w-20 border-[6px] border-white/10 border-t-violet-500"></div>
    </div>
  )
}
