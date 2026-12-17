'use client'

export default function Chapter({ time }: { time: string }) {
  function jump() {
    const player = document.querySelector<HTMLIFrameElement>('#video-player')
    if (!player) return

    const seconds = time
      .split(':')
      .reduce((sum, part) => sum * 60 + Number(part), 0)
    // Keep the same player and playback session across chapter changes.
    const origin = new URL(player.src).origin
    function command(func: string, args: (number | boolean)[] = []) {
      player?.contentWindow?.postMessage(
        JSON.stringify({ event: 'command', func, args }),
        origin,
      )
    }
    command('seekTo', [seconds, true])
    command('playVideo')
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
