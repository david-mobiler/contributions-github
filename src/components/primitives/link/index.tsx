import type { UrlObject } from 'node:url'
import * as React from 'react'
import { Link as RouterLink } from 'react-router-dom'

import { canPrefetch as defaultCanPrefetch } from '~/lib/utils/can-prefetch'
import { checkIsExternal } from '~/lib/utils/router'

function hrefToString(href: string | UrlObject): string {
  if (typeof href === 'string') return href
  const p = href.pathname || '/'
  const q = href.search || ''
  const h = href.hash || ''
  return `${p}${q}${h}`
}

export type LinkProps = {
  children: string | JSX.IntrinsicElements['a']['children']
  canPrefetch?: (href: string | UrlObject) => boolean
  replace?: boolean
  scroll?: boolean
  shallow?: boolean
  prefetch?: boolean
  href: string | UrlObject
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'href'>

const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(
  (
    {
      children,
      className,
      href,
      canPrefetch = defaultCanPrefetch,
      replace,
      scroll: _scroll,
      shallow: _shallow,
      prefetch,
      ...aProps
    },
    ref
  ) => {
    const hrefStr = hrefToString(href)

    if (!hrefStr) {
      console.warn('Link component is missing an href prop.')
      return null
    }

    const isExternal = checkIsExternal(hrefStr)

    const anchorProps = {
      ...(isExternal ? { rel: 'noopener noreferrer', target: '_blank' } : {}),
      ...aProps
    }

    if (isExternal) {
      return (
        <a className={className} href={hrefStr} ref={ref} {...anchorProps}>
          {children}
        </a>
      )
    }

    const canPrefetchHref = Boolean(href && canPrefetch(href))
    void (!prefetch || canPrefetchHref)

    return (
      <RouterLink
        className={className}
        to={hrefStr}
        replace={replace}
        ref={ref}
        {...anchorProps}
      >
        {children}
      </RouterLink>
    )
  }
)

export default Link
