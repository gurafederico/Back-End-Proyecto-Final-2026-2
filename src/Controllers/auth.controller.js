import { generateToken } from '../Utils/token-generator.js';

// usuario admin por defecto para pruebas , definido en clase
const default_user = {
    id: 1,
    email: 'admin@gmail.com',
    password: '123456'
};

// autentica credenciales y devuelve un jwt
export async function login(req, res) {
    const { email, password } = req.body || {};

    // valida que vengan email y password
    if (!email || !password) {
        return res.status(400).json({
            error: true,
            message: 'Faltan email o password'
        });
    }

    // verifica credenciales contra el usuario admin
    if (email === default_user.email && password === default_user.password) {
        const user = {
            id: default_user.id,
            email: default_user.email
        };
        const token = generateToken(user);
        return res.json({ token });
    }

    return res.status(401).json({
        error: true,
        message: 'Credenciales invalidas'
    });
}