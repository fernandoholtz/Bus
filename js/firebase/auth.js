import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut,
  onAuthStateChanged, sendPasswordResetEmail, updateProfile } from 'firebase/auth';
import { getFirebase } from './client.js';
// Serviço real isolado; não substituir o mock até validar regras e UX.
export const firebaseAuthService = {
  signUp: async (email,password,name) => {
    const {auth}=getFirebase();
    const result=await createUserWithEmailAndPassword(auth,email,password);
    if(name) await updateProfile(result.user,{displayName:name});
    return result.user;
  },
  signIn: async (email,password) => (await signInWithEmailAndPassword(getFirebase().auth,email,password)).user,
  signOut: async () => signOut(getFirebase().auth),
  resetPassword: async email => sendPasswordResetEmail(getFirebase().auth,email),
  observe: fn => onAuthStateChanged(getFirebase().auth,fn)
};
