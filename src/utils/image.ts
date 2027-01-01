export function getSafeImageSource(src: string, failed: boolean, fallbackLabel: string) {
  const source = /^(?:[a-z][a-z\d+.-]*:|\/)/i.test(src) ? src : `/${src}`
  if (!failed) return source

  const initial = fallbackLabel.trim().charAt(0).toUpperCase().replace(/[<>&"']/g, '') || '?'
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96"><rect width="96" height="96" rx="20" fill="#e8efff"/><text x="48" y="61" text-anchor="middle" font-family="Arial,sans-serif" font-size="42" font-weight="700" fill="#2563eb">${initial}</text></svg>`
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`
}
