import { createContext, useEffect, useReducer } from 'react';
import { api } from '../api';

export const MaintenanceContext = createContext(null);
const initialState = { requests: [], loading: true, error: '' };
function reducer(state, action) {
  switch (action.type) {
    case 'loaded': return { ...state, requests: action.payload, loading: false, error: '' };
    case 'failed': return { ...state, loading: false, error: action.payload };
    case 'added': return { ...state, requests: [action.payload, ...state.requests] };
    case 'changed': return { ...state, requests: state.requests.map(item => item.id === action.payload.id ? action.payload : item) };
    default: return state;
  }
}
export function MaintenanceProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  useEffect(() => {
    let active = true;
    api.get('/requests').then(({ data }) => { if (active) dispatch({ type: 'loaded', payload: data }); })
      .catch(() => { if (active) dispatch({ type: 'failed', payload: 'No pudimos conectar con el servidor. Revisa que la API esté activa.' }); });
    return () => { active = false; };
  }, []);
  async function createRequest(values) {
    const { data } = await api.post('/requests', values);
    dispatch({ type: 'added', payload: data });
    return data;
  }
  async function changeStatus(id, status) {
    const { data } = await api.patch(`/requests/${id}/status`, { status });
    dispatch({ type: 'changed', payload: data });
    return data;
  }
  return <MaintenanceContext.Provider value={{ ...state, createRequest, changeStatus }}>{children}</MaintenanceContext.Provider>;
}
