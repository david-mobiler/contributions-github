interface Contribution {
  date: string
  contributionCount: number
}

export async function fetchContributions(username: string, year?: string) {
  const token = import.meta.env.VITE_GITHUB_TOKEN
  if (!token) {
    throw new Error('Missing VITE_GITHUB_TOKEN in .env')
  }

  const yearQuery = year
    ? `(from: "${year}-01-01T00:00:00Z", to: "${year}-12-31T23:59:59Z")`
    : ''

  const query = `{
    user(login: "${username}") {
      contributionsCollection${yearQuery} {
        contributionCalendar {
          weeks {
            contributionDays {
              date
              contributionCount
            }
          }
        }
      }
    }
  }`

  const response = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({ query })
  })

  if (!response.ok) {
    const errorData = await response.json()
    throw new Error(errorData.message || `HTTP error! status: ${response.status}`)
  }

  const data = await response.json()
  const days: Contribution[] =
    data?.data?.user?.contributionsCollection?.contributionCalendar?.weeks?.flatMap(
      (week: { contributionDays: Contribution[] }) => week.contributionDays
    ) || []

  return days.map((item) => ({ date: item.date, count: item.contributionCount }))
}
