import { auth } from './firebase.js';
import {
  RecaptchaVerifier,
  signInWithPhoneNumber,
  onAuthStateChanged,
  signOut
} from 'https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js';

const phoneInput = document.querySelector('#auth-phone');
const otpInput = document.querySelector('#auth-otp');
const sendButton = document.querySelector('[data-send-otp]');
const verifyButton = document.querySelector('[data-verify-otp]');
const otpArea = document.querySelector('[data-otp-area]');
const message = document.querySelector('[data-auth-message]');
const accountBox = document.querySelector('[data-account-page]');

let confirmationResult = null;
let recaptchaVerifier = null;

const showMessage = (text) => {
  if (message) message.textContent = text;
};

onAuthStateChanged(auth, (user) => {
  const path = location.pathname;

  if (path === '/account/') {
    if (!user) {
      location.href = '/login/';
      return;
    }

    if (accountBox) {
      accountBox.replaceChildren();

      const heading = document.createElement('h2');
      heading.textContent = 'Welcome to FRAME WALA';

      const phone = document.createElement('p');
      phone.textContent = 'Verified mobile: ' + (user.phoneNumber || '');

      const logoutButton = document.createElement('button');
      logoutButton.className = 'btn';
      logoutButton.textContent = 'Logout';

      logoutButton.addEventListener('click', async () => {
        logoutButton.disabled = true;
        try {
          await signOut(auth);
          location.href = '/login/';
        } catch (error) {
          logoutButton.disabled = false;
          phone.textContent = 'Logout failed. Please try again.';
        }
      });

      accountBox.append(heading, phone, logoutButton);
    }
  }

  if (user && (path === '/login/' || path === '/signup/')) {
    location.href = '/account/';
  }
});

if (sendButton && phoneInput) {
  sendButton.addEventListener('click', async () => {
    const phone = phoneInput.value.replace(/\D/g, '');

    if (!/^[6-9]\d{9}$/.test(phone)) {
      showMessage('Enter a valid 10-digit Indian mobile number.');
      return;
    }

    sendButton.disabled = true;
    showMessage('Preparing OTP verification...');

    try {
      if (!recaptchaVerifier) {
        recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
          size: 'normal'
        });
      }

      await recaptchaVerifier.render();
      confirmationResult = await signInWithPhoneNumber(
        auth,
        '+91' + phone,
        recaptchaVerifier
      );

      otpArea.hidden = false;
      showMessage('OTP sent. Enter the 6-digit code.');
    } catch (error) {
      showMessage(error.message || 'Could not send OTP. Please try again.');

      if (recaptchaVerifier) {
        recaptchaVerifier.clear();
        recaptchaVerifier = null;
      }
    } finally {
      sendButton.disabled = false;
    }
  });
}

if (verifyButton && otpInput) {
  verifyButton.addEventListener('click', async () => {
    const code = otpInput.value.trim();

    if (!confirmationResult) {
      showMessage('Please request an OTP first.');
      return;
    }

    if (!/^\d{6}$/.test(code)) {
      showMessage('Enter the 6-digit OTP.');
      return;
    }

    verifyButton.disabled = true;
    showMessage('Verifying OTP...');

    try {
      await confirmationResult.confirm(code);
      showMessage('Mobile verified. Opening your account...');
      location.href = '/account/';
    } catch (error) {
      showMessage(error.message || 'OTP verification failed.');
    } finally {
      verifyButton.disabled = false;
    }
  });
}
