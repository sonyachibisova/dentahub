'use client'

import { AppProvider, useApp } from '@/components/smiles/app-context'
import { PhoneShell } from '@/components/smiles/phone'
import { OnboardingScreen } from '@/components/smiles/screens/onboarding'
import { HomeScreen } from '@/components/smiles/screens/home'
import { AcuteScreen } from '@/components/smiles/screens/acute'
import { StepProblemScreen } from '@/components/smiles/screens/step-problem'
import { StepPhotoScreen } from '@/components/smiles/screens/step-photo'
import { StepDescriptionScreen } from '@/components/smiles/screens/step-description'
import { AiScreen } from '@/components/smiles/screens/ai'
import { OptionsScreen } from '@/components/smiles/screens/options'
import { DoctorScreen } from '@/components/smiles/screens/doctor'
import { BookingScreen } from '@/components/smiles/screens/booking'
import { HealthScreen } from '@/components/smiles/screens/health'
import { ClinicsScreen } from '@/components/smiles/screens/clinics'

function Router() {
  const { screen } = useApp()
  switch (screen) {
    case 'onboarding':
      return <OnboardingScreen />
    case 'home':
      return <HomeScreen />
    case 'acute':
      return <AcuteScreen />
    case 'step-problem':
      return <StepProblemScreen />
    case 'step-photo':
      return <StepPhotoScreen />
    case 'step-description':
      return <StepDescriptionScreen />
    case 'ai':
      return <AiScreen />
    case 'options':
      return <OptionsScreen />
    case 'doctor':
      return <DoctorScreen />
    case 'booking':
      return <BookingScreen />
    case 'health':
      return <HealthScreen />
    case 'clinics':
      return <ClinicsScreen />
    default:
      return <OnboardingScreen />
  }
}

export default function Page() {
  return (
    <AppProvider>
      <PhoneShell>
        <Router />
      </PhoneShell>
    </AppProvider>
  )
}
