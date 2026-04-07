import {
  CSSProperties,
  FormEvent,
  MutableRefObject,
  Suspense,
  useLayoutEffect,
  useRef,
  useState
} from 'react'

import { fetchContributions } from '~/lib/github-client'

import ContributionChart from './chart/chart'
import User from './user/user'
import s from '~/app/page.module.scss'

interface Contribution {
  date: string
  count: number
}

type VisualOptions = {
  theme?: string
  font?: 'geistmono' | 'grotesque' | 'inter' | 'monaspace'
  material?: 'standard' | 'matcap'
  matcap?: string
}

type Fetcher = (username: string, year?: string) => Promise<Contribution[]>

export interface GitHubContributions3DProps {
  username?: string
  year?: string
  showMenu?: boolean
  visualOptions?: VisualOptions
  autoFetch?: boolean
  fetcher?: Fetcher
  width?: CSSProperties['width']
  height?: CSSProperties['height']
}

export default function GitHubContributions3D({
  username: initialUsername = '',
  year: initialYear = 'default',
  showMenu = true,
  visualOptions,
  autoFetch = true,
  fetcher = fetchContributions,
  width,
  height
}: GitHubContributions3DProps) {
  const [contributions, setContributions] = useState<Contribution[]>([])
  const [username, setUsername] = useState(initialUsername)
  const [year, setYear] = useState(initialYear)
  const [loading, setLoading] = useState(false)
  const [lastQuery, setLastQuery] = useState('')
  const [error, setError] = useState<string | null>(null)
  const canvasRef = useRef() as MutableRefObject<HTMLCanvasElement>

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const isYear = year.toLowerCase() !== 'default'
      const queryKey = `${username}:${isYear ? year : 'all'}`
      if (queryKey !== lastQuery) {
        const data = await fetcher(username, isYear ? year : undefined)
        setContributions(data)
        setLastQuery(queryKey)
      }
    } catch (err: any) {
      setError(err.message)
      console.error('Error fetching contributions:', err)
    } finally {
      setLoading(false)
    }
  }

  useLayoutEffect(() => {
    if (autoFetch && username && year) {
      handleSubmit({ preventDefault: () => {} } as FormEvent)
    }
  }, [])

  return (
    <>
      <User
        handleSubmit={handleSubmit}
        loading={loading}
        username={username}
        year={year}
        setYear={setYear}
        setUsername={setUsername}
        contributions={contributions}
        canvasRef={canvasRef}
        showMenu={showMenu}
      />
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      <Suspense fallback={<div className={s.loader}>Loading Textures</div>}>
        <ContributionChart
          canvasRef={canvasRef}
          year={year}
          username={username}
          contributions={contributions}
          visualOptions={visualOptions}
          width={width}
          height={height}
        />
      </Suspense>
    </>
  )
}
