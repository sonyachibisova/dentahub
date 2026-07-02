import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export type AiFinding = {
  title: string;
  detail: string;
  confidence: number; // 0..1
  severity?: 'low' | 'medium' | 'high';
};

export type AiResult = {
  summary?: string;
  findings: AiFinding[];
  manipulations: string[];
  recommendation?: string;
  complexity: 'low' | 'medium' | 'high';
};

type RequestState = {
  complaintId?: string;
  photos: string[]; // локальные uri фотографий
  description: string;
  aiResult?: AiResult;
};

type RequestContextValue = RequestState & {
  setComplaint: (id: string) => void;
  addPhoto: (uri: string) => void;
  removePhoto: (uri: string) => void;
  setDescription: (text: string) => void;
  setAiResult: (result: AiResult) => void;
  reset: () => void;
};

const EMPTY: RequestState = {
  complaintId: undefined,
  photos: [],
  description: '',
  aiResult: undefined,
};

const RequestContext = createContext<RequestContextValue | null>(null);

export function RequestProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<RequestState>(EMPTY);

  const value = useMemo<RequestContextValue>(
    () => ({
      ...state,
      setComplaint: (id) => setState((s) => ({ ...s, complaintId: id })),
      addPhoto: (uri) =>
        setState((s) =>
          s.photos.includes(uri) ? s : { ...s, photos: [...s.photos, uri] }
        ),
      removePhoto: (uri) =>
        setState((s) => ({ ...s, photos: s.photos.filter((p) => p !== uri) })),
      setDescription: (text) => setState((s) => ({ ...s, description: text })),
      setAiResult: (result) => setState((s) => ({ ...s, aiResult: result })),
      reset: () => setState(EMPTY),
    }),
    [state]
  );

  return <RequestContext.Provider value={value}>{children}</RequestContext.Provider>;
}

export function useRequest() {
  const ctx = useContext(RequestContext);
  if (!ctx) {
    throw new Error('useRequest должен использоваться внутри RequestProvider');
  }
  return ctx;
}
