import { collection, addDoc, query, where, orderBy, limit, getDocs, serverTimestamp, doc, updateDoc } from 'firebase/firestore';
import { getFirebase } from './client.js';
const kinds=new Set(['no_connection','damaged_cable','app_error','other']);
export const firebaseIncidentService = {
  report: async ({stationId,connectorId,networkId,category,message}) => {
    const {auth,db}=getFirebase();
    if (!auth.currentUser || !kinds.has(category) || !stationId || !connectorId || !networkId) throw Error('Dados inválidos ou sem sessão.');
    if (typeof message !== 'string' || message.length>1000) throw Error('Descrição inválida.');
    const docRef=await addDoc(collection(db,'incidents'), {
      reporterUid:auth.currentUser.uid,stationId,connectorId,networkId,
      category,message:message.trim(),status:'open',createdAt:serverTimestamp()
    });
    return docRef.id;
  },
  mine: async () => {
    const {auth,db}=getFirebase();
    if(!auth.currentUser) throw Error('Login obrigatório.');
    const r=await getDocs(query(collection(db,'incidents'),
      where('reporterUid','==',auth.currentUser.uid),orderBy('createdAt','desc'),limit(50)));
    return r.docs.map(x=>({id:x.id,...x.data()}));
  },
  forNetwork: async networkId => {
    const r=await getDocs(query(collection(getFirebase().db,'incidents'),
      where('networkId','==',networkId),orderBy('createdAt','desc'),limit(100)));
    return r.docs.map(x=>({id:x.id,...x.data()}));
  },
  updateStatus: async (id,status,note='') => {
    if(!['triage','maintenance','resolved'].includes(status)) throw Error('Status inválido.');
    return updateDoc(doc(getFirebase().db,'incidents',id),
      {status,resolutionNote:String(note).slice(0,1000),updatedAt:serverTimestamp()});
  }
};
