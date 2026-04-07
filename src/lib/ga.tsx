import * as React from 'react'
import { useLocation } from 'react-router-dom'

import { gaTrackingId, siteURL } from './constants'

declare global {
  interface Window {
    gtag: undefined | ((...args: any[]) => void)
  }
}

// https://developers.google.com/analytics/devguides/collection/gtagjs/pages
export const pageview = (url: string) => {
  if (!gaTrackingId) return
  if (!window.gtag) {
    console.warn('window.gtag is not defined')
    return
  }
  window.gtag('config', gaTrackingId, {
    page_path: url
  })
}

// https://developers.google.com/analytics/devguides/collection/gtagjs/events
export const event = ({
  action,
  category,
  label,
  value
}: {
  action: string
  category: string
  label: string
  value: string
}) => {
  if (!window.gtag) {
    console.warn('window.gtag is not defined')
    return
  }
  window.gtag('event', action, {
    event_category: category,
    event_label: label,
    value: value
  })
}

export const GAScripts = () => {
  React.useEffect(() => {
    if (!gaTrackingId) return
    if (document.getElementById('gtag-js')) return

    const s1 = document.createElement('script')
    s1.id = 'gtag-js'
    s1.async = true
    s1.src = `https://www.googletagmanager.com/gtag/js?id=${gaTrackingId}`
    document.body.appendChild(s1)

    const s2 = document.createElement('script')
    s2.id = 'gtag-init'
    s2.textContent = `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', '${gaTrackingId}', {
        page_path: window.location.pathname,
      });
    `
    document.body.appendChild(s2)
  }, [])

  return null
}

export const useAppGA = () => {
  const location = useLocation()

  const url = React.useMemo(
    () =>
      String(siteURL).substring(0, String(siteURL).length - 1) +
      (location.pathname + location.search),
    [location.pathname, location.search]
  )

  React.useEffect(() => {
    if (!gaTrackingId) return
    pageview(url)
  }, [url])
}
