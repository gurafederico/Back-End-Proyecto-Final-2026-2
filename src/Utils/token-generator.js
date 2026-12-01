import jwt from 'jsonwebtoken';
import 'dotenv/config';

const secret_key = process.env.JWT_SECRET_KEY;

// genera un token jwt con expiracion
export const generateToken = (userData) => {
    if (!secret_key) {
        throw new Error('Falta configurar JWT_SECRET_KEY en el .env');
    }

    const user = {
        id: userData.id,
        email: userData.email
    };
    const expiration = { expiresIn: '1h' };

    return jwt.sign(user, secret_key, expiration);
};