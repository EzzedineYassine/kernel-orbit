import { OrbitProvider } from './hooks/OrbitProvider'
import { LanguageProvider } from './i18n/LanguageProvider'
import { PresentationProvider } from './presentation/PresentationContext'
import { PresentationShell } from './presentation/PresentationShell'

function App() {
  return (
    <LanguageProvider>
      <OrbitProvider>
        <PresentationProvider>
          <PresentationShell />
        </PresentationProvider>
      </OrbitProvider>
    </LanguageProvider>
  )
}

export default App
