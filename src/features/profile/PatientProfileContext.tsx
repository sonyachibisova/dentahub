import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

export type MedicalFile = {
  uri: string;
  name: string;
};

type PatientProfileValue = {
  ctScan?: MedicalFile;
  setCtScan: (file: MedicalFile) => void;
  removeCtScan: () => void;
};

const PatientProfileContext = createContext<PatientProfileValue | null>(null);

export function PatientProfileProvider({ children }: { children: ReactNode }) {
  const [ctScan, setCt] = useState<MedicalFile>();

  const setCtScan = useCallback((file: MedicalFile) => setCt(file), []);
  const removeCtScan = useCallback(() => setCt(undefined), []);

  const value = useMemo(
    () => ({ ctScan, setCtScan, removeCtScan }),
    [ctScan, setCtScan, removeCtScan]
  );

  return (
    <PatientProfileContext.Provider value={value}>{children}</PatientProfileContext.Provider>
  );
}

export function usePatientProfile() {
  const ctx = useContext(PatientProfileContext);
  if (!ctx) throw new Error('usePatientProfile должен использоваться внутри PatientProfileProvider');
  return ctx;
}
