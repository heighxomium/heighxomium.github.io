'use client'

import { useEffect, useState, type ImgHTMLAttributes } from 'react'
import { getSafeImageSource } from '@/utils/image'

type SafeImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> & {
  src: string
  fallbackLabel: string
}

export default function SafeImage({ src, fallbackLabel, alt = '', onError, ...props }: SafeImageProps) {
  const [failed, setFailed] = useState(false)

  useEffect(() => setFailed(false), [src])

  return (
    <img
      {...props}
      alt={alt}
      src={getSafeImageSource(src, failed, fallbackLabel)}
      onError={(event) => {
        setFailed(true)
        onError?.(event)
      }}
    />
  )
}
