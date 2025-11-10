// src/app/controllers/SessionController.js
// biome-ignore assist/source/organizeImports: <explanation>
import * as Yup from 'yup';
import User from '../models/User.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import authConfig from './../../config/auth.js'; // CORRETO: import default

class SessionController {
  async store(request, response) {
    try {
    

    
      const schema = Yup.object({
        email: Yup.string().email().required(),
        password: Yup.string().min(6).required(),
      });

      const isValid = await schema.isValid(request.body, {
        abortEarly: false,
        strict: true,
      });

      if (!isValid) {
        return response.status(400).json({ error: 'Email or password incorrect' });
      }

      const { email, password } = request.body;

      // Busca usuário no banco
      const existentUser = await User.findOne({ where: { email } });

      if (!existentUser) {
        return response.status(400).json({ error: 'Email or password incorrect' });
      }

      // Verifica senha
      const isPasswordCorrect = await bcrypt.compare(password, existentUser.password_hash);

      if (!isPasswordCorrect) {
        return response.status(400).json({ error: 'Email or password incorrect' });
      }

      // Gera token JWT
      const token = jwt.sign(
        { id: existentUser.id },
        authConfig.secret,
        { expiresIn: authConfig.expiresIn }
      );

      // Retorna usuário + token
      return response.status(200).json({
        id: existentUser.id,  
        name: existentUser.name,
        email: existentUser.email,
        admin: existentUser.admin,
        token,
      });

    } catch (error) {
      console.error('🔥 Erro inesperado no login:', error);
      return response.status(500).json({ error: 'Internal server error' });
    }
  }
}

export default new SessionController();

