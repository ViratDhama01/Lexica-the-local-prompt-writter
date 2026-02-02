
import CryptoJS from 'crypto-js';

const SECRET_KEY = 'LEXICA_SECRET_KEY'; // In a real app, this should be an env var or derived from password

const secureStorage = {
    setItem: (key, value) => {
        try {
            const encryptedValue = CryptoJS.AES.encrypt(JSON.stringify(value), SECRET_KEY).toString();
            localStorage.setItem(key, encryptedValue);
        } catch (error) {
            console.error('Error encrypting data:', error);
        }
    },

    getItem: (key) => {
        try {
            const encryptedValue = localStorage.getItem(key);
            if (!encryptedValue) return null;

            const bytes = CryptoJS.AES.decrypt(encryptedValue, SECRET_KEY);
            const decryptedData = JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
            return decryptedData;
        } catch (error) {
            console.error('Error decrypting data:', error);
            return null;
        }
    },

    removeItem: (key) => {
        localStorage.removeItem(key);
    }
};

export default secureStorage;
