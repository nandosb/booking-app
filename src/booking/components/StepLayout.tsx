import type { ReactNode } from 'react'
import { Header } from './Header.tsx'
import { ProgressBar } from './ProgressBar.tsx'
import './StepLayout.css'

interface StepLayoutProps {
  children: ReactNode
  title?: string
}

export function StepLayout({ children, title }: StepLayoutProps) {
  return (
    <div className="step-layout">
      <Header />
      {title && <h2 className="step-layout__title">{title}</h2>}
      <div className="step-layout__content">
        {children}
      </div>
      <ProgressBar />
    </div>
  )
}
