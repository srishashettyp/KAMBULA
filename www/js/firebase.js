import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyAWqNnvY2cBxNbW4spqejxW_gpVS2bTxIo",
    authDomain: "kambala-live.firebaseapp.com",
    projectId: "kambala-live",
    storageBucket: "kambala-live.firebasestorage.app",
    messagingSenderId: "264594543284",
    appId: "1:264594543284:web:dac0953422fa8a78ff7de1"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);