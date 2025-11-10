import jwt from 'jsonwebtoken';
import authConfig from './../config/auth.js';
import User from '../app/models/User.js'; // 👈 importante

const authMiddleware = async (request, response, next) => {
  const authToken = request.headers.authorization;
  console.log('🟢 Header recebido:', authToken);

  if (!authToken) {
    console.log('🚫 Nenhum token fornecido');
    return response.status(401).json({ error: 'Token not provided' });
  }

  const token = authToken.split(' ')[1];
  console.log('🔹 Token extraído:', token);

  try {
    // Verifica o token
    const decoded = jwt.verify(token, authConfig.secret);
    console.log('✅ Token decodificado:', decoded);

    // Busca o usuário no banco para confirmar existência e admin
    const user = await User.findByPk(decoded.id);
    if (!user) {
      console.log('🚫 Usuário não encontrado no banco');
      return response.status(401).json({ error: 'User not found' });
    }

    // Armazena os dados no request
    request.userId = user.id;
    request.userIsAdmin = user.admin; // 👈 ESSENCIAL pro adminMiddleware funcionar

    return next();
  } catch (error) {
    console.log('❌ Erro ao verificar token:', error.message);
    return response.status(401).json({ error: 'Token is invalid' });
  }
};

export default authMiddleware;
