import { ClinicsView } from '@/components/smiles/ClinicsView';

/** Ближайшие врачи — перенос макета «фронт/smiles-emergency-doctors.html» 1-в-1. */
export default function EmergencyDoctorsScreen() {
  return <ClinicsView title="Ближайшие врачи" withSlots />;
}
