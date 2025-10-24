import * as Yup from 'yup';
import User from '../models/User.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import authConfig from './../../config/auth.js';

class sessionController {
  async store(request, response) {
    const schema = Yup.object({
      email: Yup.string().email().required(),
      password: Yup.string().min(6).required(),
    });

    const isValid = await schema.isValid(request.body, {
      abortEarly: false,
      strict: true,
    });

    const emailOrPasswordIncorrect = () => {
      return response
        .status(400)
        .json({ error: 'Email or password incorrect' });
    };

    if (!isValid) {
      return emailOrPasswordIncorrect(); 
    }

    const { email, password } = request.body;

    const existentUser = await User.findOne({ where: { email } });

    if (!existentUser) {
      return emailOrPasswordIncorrect();
    }

    const isPasswordCorrect = await bcrypt.compare(
      password,
      existentUser.password_hash
    );

    if (!isPasswordCorrect) {
      return emailOrPasswordIncorrect();
    }

    const token = jwt.sign(
      { id: existentUser.id },
      autyhConfig.secret,
      { 
        expiresIn: authConfig.expiresIn,

       }
    );

    return response.status(200).json({
      id: existentUser.id,
      name: existentUser.name,
      email: existentUser.email,
      admin: existentUser.admin,
      token,
    });
  }
}

export default new sessionController();
