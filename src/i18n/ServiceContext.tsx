import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { ServiceId } from '../config/site'

type ServiceContextValue = {
  selected: ServiceId | null
  chooseService: (service: ServiceId, scrollToBooking?: boolean) => void
}

const ServiceContext = createContext<ServiceContextValue | null>(null)

export function ServiceProvider({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState<ServiceId | null>(null)

  const chooseService = useCallback(
    (service: ServiceId, scrollToBooking = false) => {
      setSelected(service)
      if (!scrollToBooking) return
      const reduceMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches
      window.requestAnimationFrame(() => {
        document.getElementById('agenda')?.scrollIntoView({
          behavior: reduceMotion ? 'auto' : 'smooth',
          block: 'start',
        })
      })
    },
    [],
  )

  const value = useMemo(
    () => ({ selected, chooseService }),
    [selected, chooseService],
  )

  return (
    <ServiceContext.Provider value={value}>{children}</ServiceContext.Provider>
  )
}

export function useServiceChoice() {
  const ctx = useContext(ServiceContext)
  if (!ctx) {
    throw new Error('useServiceChoice must be used within ServiceProvider')
  }
  return ctx
}
