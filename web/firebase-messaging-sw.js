// Импортируем Firebase SDK (Compat-версию)
importScripts("https://www.gstatic.com/firebasejs/10.7.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.7.0/firebase-messaging-compat.js");

// Твоя конфигурация из Firebase Console (Project Settings -> General)
const firebaseConfig = {
  apiKey: "AIzaSyCncx2w_osG3AdzTaADFTgY_Lx1_Trfi3Y",
  authDomain: "lqwyt-66392.firebaseapp.com",
  projectId: "lqwyt-66392",
  storageBucket: "lqwyt-66392.firebasestorage.app",
  messagingSenderId: "923526233259",
  appId: "1:923526233259:web:cc3d39e9f84af63a268bee"
};

// Инициализируем Firebase
firebase.initializeApp(firebaseConfig);
const messaging = firebase.messaging();

// Слушатель фоновых сообщений
messaging.onBackgroundMessage((payload) => {
  console.log("Получено фоновое сообщение: ", payload);
});
