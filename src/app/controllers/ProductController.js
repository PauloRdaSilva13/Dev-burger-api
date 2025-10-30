/** biome-ignore-all lint/correctness/useParseIntRadix: <explanation> */
/** biome-ignore-all assist/source/organizeImports: <explanation> */
import * as Yup from 'yup';
import Product from './../models/Product.js';
import Category from './../models/Category.js';

class productController {
  async store(request, response) {
    const schema = Yup.object({
      name: Yup.string().required(),
      price: Yup.number().required(),
      category_id: Yup.number().required(),
      offer: Yup.boolean(),
    });
    try {
      schema.validateSync(request.body, { abortEarly: false});
    } catch (err) {
      console.log(err);
      return response.status(400).json({ error: err.errors });
    }

const { name, price, category_id, offer} = request.body;
const filename = request.file ? request.file.filename : null;

try {
  
  console.log('📦 Dados recebidos:', {
    name,
    price,
    priceType: typeof price,
    category_id,
    path: filename,
    offer,
  });

  const newProduct = await Product.create({
    name,
    price: parseInt(price, 10),
    category_id,
    path: filename,
    offer,
  });

  console.log('✅ Produto criado:', newProduct);
  return response.status(201).json(newProduct);
} catch (err) {
  console.error(err);
  return response.status(500).json({ error: 'Internal server error' });
}
  }
   async update (request, response) {
    const schema = Yup.object({
      name: Yup.string(),
      category_id: Yup.number(),
      offer: Yup.boolean(),
    });
    try {
      schema.validateSync(request.body, { abortEarly: false});
    } catch (err) {
      console.log(err);
      return response.status(400).json({ error: err.errors });
    }

const { name, price, category_id, offer} = request.body;
const {id } = request.params;

let path
if (request.file) {
  const {filename}= request.file;
  path= filename;
}

const filename = request.file ? request.file.filename : null;

try {
  
  console.log('📦 Dados recebidos:', {
    name,
    price,
    priceType: typeof price,
    category_id,
    path,
    offer,
  });

         await Product.update({
    name,
    price: parseInt(price, 10),
    category_id,
    path: filename,
    offer,
  });

  console.log('✅ Produto criado:', updatedProduct);
  return response.status(200).json();
} catch (err) {
  console.error(err);
  return response.status(500).json({ error: 'Internal server error' });
}
  }
  async index(_request, response) {
    const products = await Product.findAll({
      include:{
      model: Category,
      as: 'category',
      attributes: ['id', 'name'],
    },
    } ,{
      where:{
        id,
      }
    });

    
    return response.status(200).json(products);
  }
}
  
export default new productController();
