const COOKIE_NAME = 'diw_failed_questions'
const MAX_AGE_SECONDS = 60 * 60 * 24 * 180

function canUseCookies() {
  return typeof document !== 'undefined'
}

export function getFailedQuestionIds() {
  if (!canUseCookies()) return []

  const cookie = document.cookie
    .split('; ')
    .find((item) => item.startsWith(`${COOKIE_NAME}=`))

  if (!cookie) return []

  try {
    const value = decodeURIComponent(cookie.split('=').slice(1).join('='))
    const ids = JSON.parse(value)
    return Array.isArray(ids)
      ? ids.filter((id) => Number.isInteger(id))
      : []
  } catch {
    return []
  }
}

export function setFailedQuestionIds(ids) {
  if (!canUseCookies()) return

  const normalizedIds = [...new Set(ids)]
    .filter((id) => Number.isInteger(id))
    .sort((a, b) => a - b)

  document.cookie = [
    `${COOKIE_NAME}=${encodeURIComponent(JSON.stringify(normalizedIds))}`,
    `max-age=${MAX_AGE_SECONDS}`,
    'path=/',
    'SameSite=Lax',
  ].join('; ')
}

export function updateFailedQuestionsFromResult(resultItems) {
  const previousIds = new Set(getFailedQuestionIds())

  resultItems.forEach((item) => {
    if (item.selected && item.selected !== item.answer) {
      previousIds.add(item.id)
    }

    if (item.selected === item.answer) {
      previousIds.delete(item.id)
    }
  })

  setFailedQuestionIds([...previousIds])
  return getFailedQuestionIds()
}
