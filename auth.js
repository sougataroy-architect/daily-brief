// auth.js — included in every protected page
// Checks sessionStorage for login flag. Redirects to login.html if not authenticated.
(function() {
  const SESSION_KEY = 'adaptsphere_auth';
  const isLoggedIn = sessionStorage.getItem(SESSION_KEY) === 'true';
  if (!isLoggedIn) {
    window.location.replace('login.html');
  }
})();
