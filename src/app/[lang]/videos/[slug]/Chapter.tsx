'use client'

export default function Chapter({ time }: { time: string }) {
  function jump() {
    const player = document.querySelector<HTMLIFrameElement>('#video-player')
    if (!player) return

    const seconds = time
      .split(':')
      .reduce((sum, part) => sum * 60 + Number(part), 0)
    const url = new URL(player.src)
    url.searchParams.set('start', String(seconds))
    url.searchParams.set('autoplay', '1')
    player.src = url.href
    player.scrollIntoView({ block: 'nearest' })
  }

  return (
    <button
      type="button"
      onClick={jump}
      aria-controls="video-player"
      style={{
        all: 'revert',
        font: 'inherit',
        color: 'inherit',
        background: 'none',
        border: 0,
        padding: 0,
        cursor: 'pointer',
        textDecoration: 'underline',
      }}
    >
      {time}
    </button>
  )
}
