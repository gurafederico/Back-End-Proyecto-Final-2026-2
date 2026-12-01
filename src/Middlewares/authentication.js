import jwt from 'jsonwebtoken';
import 'dotenv/config';

const secret_key = process.env.JWT_SECRET_KEY;

// middleware para validar el token jwt en rutas protegidas
export const authentication = (req, res, next) => {
    if (!secret_key) {
        return res.status(500).json({
            error: true,
            message: 'Falta configurar JWT_SECRET_KEY en el servidor'
        });
    }

    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    // si no viene token en el header
    if (!token) {
        return res.status(401).json({
            error: true,
            message: 'Token de acceso requerido'
        });
    }

    // verificar validez y expiracion del token
    jwt.verify(token, secret_key, (err, decoded) => {
        if (err) {
            return res.status(403).json({
                error: true,
                message: 'Token invalido o expirado'
            });
        }

        req.user = decoded;
        next();
    });
};