import { collection, getDocs, doc, getDoc, query, limit } from 'firebase/firestore';
import { getFirebase } from './client.js';
export const firebaseStationService = {
  list: async () => {
    const rows=await getDocs(query(collection(getFirebase().db,'stations'),limit(100)));
    return rows.docs.map(x=>({id:x.id,...x.data()}));
  },
  getById: async id => {
    const x=await getDoc(doc(getFirebase().db,'stations',id));
    return x.exists()?{id:x.id,...x.data()}:null;
  }
};
