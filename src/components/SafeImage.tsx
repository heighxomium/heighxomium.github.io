import { useEffect, useState } from 'react'
import type { ImgHTMLAttributes } from 'react'
import { getSafeImageSource } from '../utils/image'

type SafeImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> & {
  src: string
  fallbackLabel: string
}

export default function SafeImage({ src, fallbackLabel, onError, ...props }: SafeImageProps) {
  const [failed, setFailed] = useState(false)

  useEffect(() => setFailed(false), [src])

  return (
    <img
      {...props}
      src={getSafeImageSource(src, failed, fallbackLabel)}
      onError={(event) => {
        setFailed(true)
        onError?.(event)
      }}
    />
  )
}
