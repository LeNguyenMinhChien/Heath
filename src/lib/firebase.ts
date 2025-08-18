
'use client';

import {initializeApp, getApps, getApp} from 'firebase/app';
import {getAuth} from 'firebase/auth';
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  projectId: 'healthflow-pfvl5',
  appId: '1:608137394084:web:e775fb9a6b3630ef553331',
  storageBucket: 'healthflow-pfvl5.firebasestorage.app',
  apiKey: 'AIzaSyBbRhvFqxkD8lzQSOepR7qIPuAE08CclRw',
  authDomain: 'healthflow-pfvl5.firebaseapp.com',
  measurementId: '',
  messagingSenderId: '608137394084',
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export {app, auth, db};
