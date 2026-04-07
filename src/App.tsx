import '~/css/global.scss'

import { AppHooks } from '~/app/app-hooks'
import { Providers } from '~/app/providers'
import GitHubContributions3D from '~/components/github-contributions-3d'

export default function App() {
  const params = new URLSearchParams(window.location.search)

  return (
    <Providers>
      <GitHubContributions3D
        username={params.get('username') || 'david-mobiler'}
        year={params.get('year') || '2026'}
        showMenu={params.get('menu') === null ? true : params.get('menu') === 'true'}
        visualOptions={{
          theme: params.get('theme') || undefined,
          font: (params.get('font') as
            | 'geistmono'
            | 'grotesque'
            | 'inter'
            | 'monaspace'
            | null) || undefined,
          material: (params.get('material') as 'standard' | 'matcap' | null) || undefined,
          matcap: params.get('matcap') || undefined
        }}
        width="80vw"
        height="70vh"
      />
      {/* <AppHooks /> */}
    </Providers>
  )
}
