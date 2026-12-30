import { collection, getDocs, query, limit } from 'firebase/firestore';
import { getFirebase } from './client.js';
export async function listNetworkFinance(networkId) {
  if (!/^[A-Za-z0-9_-]{1,100}$/.test(networkId)) throw Error('Rede inválida.');
  const r=await getDocs(query(collection(getFirebase().db,'networks',networkId,'finance'),limit(100)));
  return r.docs.map(x=>({id:x.id,...x.data()}));
}
// Escrituras financeiras são bloqueadas pelas rules; somente backend confiável.
