/** biome-ignore-all lint/correctness/useParseIntRadix: <explanation> */
import * as Yup from 'yup';
import Category from '../models/Category.js';

class CategoryController {
  async store(request, response) {
    const schema = Yup.object({
      name: Yup.string().required(),
    });
    try {
      schema.validateSync(request.body, { abortEarly: false});
    } catch (err) {
      console.log(err);
      return response.status(400).json({ error: err.errors });
    }

const { name } = request.body;
const {filename} = request.file;

const existingCategory = await Category.findOne({
   where: {
     name,
     path: filename,
    } 
  });

  if (existingCategory) {
    return response.status(400).json({ error: 'Category already exists' });
  }
try {
  
  console.log('📦 Dados recebidos:', {
    name,
  
  });

  const newCategory = await Category.create({
    name,
  
  });

  console.log('✅ Produto criado:', newCategory);
  return response.status(201).json(newCategory);
} catch (err) {
  console.error(err);
  return response.status(500).json({ error: 'Internal server error' });
}
  }
  async index(_request, response) {
    const categories= await Category.findAll();

    
    return response.status(200).json(categories);
  }
}
  
export default new CategoryController();
