const imageWidths = [
  16, 32, 48, 64, 96, 128, 256, 384, 640, 750, 828, 1080, 1200, 1920, 2048, 3840
] as const

export type NextImageWidth = (typeof imageWidths)[number]

export const getNextImageSrc = ({
  src,
  width,
  quality = 75
}: {
  src: string
  width: NextImageWidth
  quality?: number
}) => {
  void width
  void quality
  return src
}

export const findClosestNextImageWidth = (width: number): NextImageWidth => {
  return (
    (imageWidths.find((w) => w >= width) ||
      imageWidths[imageWidths.length - 1]) ??
    3840
  )
}

export const getImageSizes = (
  desktop: number,
  tablet?: number,
  mobile?: number
) => {
  return `${typeof mobile === 'number' && `(max-width: 767px) ${mobile}vw, `}${
    typeof tablet === 'number' && `(max-width: 1024px) ${tablet}vw, `
  }${desktop}vw`.replace(/undefined/g, '')
}
