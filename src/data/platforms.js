// Central registry of platform constraints.
// Adding a new platform means adding one entry here — every other
// component (selector, counter, preview, validator) reads from this list.

export const PLATFORMS = [
  {
    id: 'twitter',
    label: 'X / Twitter',
    color: '#1D9BF0',
    charLimit: 280,
    maxImages: 4,
    maxVideos: 1,
    mediaRequired: false,
    recommendedHashtags: 2,
    maxHashtags: 5,
    supportsVideo: true,
    notes: 'Threads count as separate posts. Links count as 23 characters regardless of length.'
  },
  {
    id: 'instagram',
    label: 'Instagram',
    color: '#E1306C',
    charLimit: 2200,
    maxImages: 10,
    maxVideos: 1,
    mediaRequired: true,
    recommendedHashtags: 5,
    maxHashtags: 30,
    supportsVideo: true,
    notes: 'A post cannot be published without at least one photo or video.'
  },
  {
    id: 'facebook',
    label: 'Facebook',
    color: '#1877F2',
    charLimit: 63206,
    maxImages: 10,
    maxVideos: 1,
    mediaRequired: false,
    recommendedHashtags: 2,
    maxHashtags: 10,
    supportsVideo: true,
    notes: 'Long posts are truncated with "See more" after roughly 470 characters.'
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    color: '#0A66C2',
    charLimit: 3000,
    maxImages: 9,
    maxVideos: 1,
    mediaRequired: false,
    recommendedHashtags: 3,
    maxHashtags: 5,
    supportsVideo: true,
    notes: 'Posts over ~210 characters are collapsed behind "…see more".'
  }
]

export const getPlatform = (id) => PLATFORMS.find((p) => p.id === id)

// Pulls #hashtags out of the raw text.
export const extractHashtags = (text) => {
  const matches = text.match(/#[\p{L}0-9_]+/gu)
  return matches ? matches : []
}

// Runs every validation rule for one platform against the current draft
// and returns a structured result the UI can render directly.
export const validateForPlatform = (platform, { text, media }) => {
  const issues = []
  const length = text.length
  const hashtags = extractHashtags(text)
  const images = media.filter((m) => m.type === 'image').length
  const videos = media.filter((m) => m.type === 'video').length

  let charStatus = 'ok'
  if (length > platform.charLimit) charStatus = 'error'
  else if (length > platform.charLimit * 0.9) charStatus = 'warning'

  if (charStatus === 'error') {
    issues.push({
      level: 'error',
      message: `${length - platform.charLimit} characters over the ${platform.charLimit.toLocaleString()} limit.`
    })
  } else if (charStatus === 'warning') {
    issues.push({
      level: 'warning',
      message: `Approaching the ${platform.charLimit.toLocaleString()}-character limit.`
    })
  }

  if (platform.mediaRequired && media.length === 0) {
    issues.push({ level: 'error', message: 'This platform requires at least one photo or video.' })
  }

  if (images > platform.maxImages) {
    issues.push({ level: 'error', message: `Only ${platform.maxImages} images allowed, ${images} attached.` })
  }

  if (videos > platform.maxVideos) {
    issues.push({ level: 'error', message: `Only ${platform.maxVideos} video allowed, ${videos} attached.` })
  }

  if (videos > 0 && !platform.supportsVideo) {
    issues.push({ level: 'error', message: 'Video is not supported on this platform.' })
  }

  if (hashtags.length > platform.maxHashtags) {
    issues.push({
      level: 'error',
      message: `${hashtags.length} hashtags used, maximum is ${platform.maxHashtags}.`
    })
  } else if (hashtags.length > platform.recommendedHashtags) {
    issues.push({
      level: 'warning',
      message: `${hashtags.length} hashtags used — ${platform.recommendedHashtags} or fewer is recommended.`
    })
  }

  if (length === 0 && media.length === 0) {
    issues.push({ level: 'warning', message: 'Empty post — add text or media before publishing.' })
  }

  const hasError = issues.some((i) => i.level === 'error')
  const hasWarning = issues.some((i) => i.level === 'warning')

  return {
    length,
    charStatus,
    hashtags,
    images,
    videos,
    issues,
    isValid: !hasError,
    status: hasError ? 'error' : hasWarning ? 'warning' : 'ok'
  }
}
