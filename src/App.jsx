import { useEffect } from 'react'
import { MotionConfig } from 'motion/react'
import { useOSStore } from './store/useOSStore'
import { BootScreen } from './components/os/BootScreen'
import { LoginScreen } from './components/os/LoginScreen'
import { Desktop } from './components/os/Desktop'
import { ShutdownScreen } from './components/os/ShutdownScreen'

export function App() {
  const phase = useOSStore((s) => s.phase)
  const themeMode = useOSStore((s) => s.themeMode)
  const reducedMotion = useOSStore((s) => s.reducedMotion)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', themeMode)
  }, [themeMode])

  useEffect(() => {
    document.documentElement.setAttribute(
      'data-reduced-motion',
      reducedMotion ? 'true' : 'false'
    )
  }, [reducedMotion])

  return (
    <MotionConfig reducedMotion={reducedMotion ? 'always' : 'user'}>
      {phase === 'boot' ? <BootScreen /> : null}
      {phase === 'login' ? <LoginScreen /> : null}
      {phase === 'desktop' ? <Desktop /> : null}
      {phase === 'shutdown' ? <ShutdownScreen /> : null}
    </MotionConfig>
  )
}

export default App
