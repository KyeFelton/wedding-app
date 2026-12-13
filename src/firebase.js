import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyDFXimbVH-Knu3SGr659kNCpDebhpikCMA',
  authDomain: 'wedding-f5f03.firebaseapp.com',
  projectId: 'wedding-f5f03',
  storageBucket: 'wedding-f5f03.firebasestorage.app',
  messagingSenderId: '69033089857',
  appId: '1:69033089857:web:430304e5b679391bbb5fc0',
}

const app = initializeApp(firebaseConfig)

export const db = getFirestore(app)
