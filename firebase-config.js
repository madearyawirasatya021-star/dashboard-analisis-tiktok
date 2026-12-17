export const firebaseConfig = {
  apiKey: "GANTI_DENGAN_API_KEY",
  authDomain: "GANTI_DENGAN_PROJECT_ID.firebaseapp.com",
  projectId: "GANTI_DENGAN_PROJECT_ID",
  appId: "GANTI_DENGAN_APP_ID"
};

export const isFirebaseConfigured = Object.values(firebaseConfig).every(value =>
  value && !value.startsWith("GANTI_DENGAN_")
);
