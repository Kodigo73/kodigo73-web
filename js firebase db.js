import { db } from "./firebase-config.js";
import {
  collection, getDocs, addDoc, doc, setDoc, deleteDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

export const FB = {
  async getAll(col) {
    const snap = await getDocs(collection(db, col));
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  },
  async add(col, data) {
    return await addDoc(collection(db, col), data);
  },
  async set(col, id, data) {
    return await setDoc(doc(db, col, id), data);
  },
  async eliminar(col, id) {
    return await deleteDoc(doc(db, col, id));
  }
};
