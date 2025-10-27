/** biome-ignore-all lint/correctness/useParseIntRadix: <explanation> */
import * as Yup from 'yup';
import Product from './../models/Product.js'

class productController {
  async store(request, response) {
    const schema = Yup.object({
      name: Yup.string().required(),
      price: Yup.number().required(),
      category_id: Yup.number().required(),
    });
    try {
      schema.validateSync(request.body, { abortEarly: false});
    } catch (err) {
      console.log(err);
      return response.status(400).json({ error: err.errors });
    }

const { name, price, category_id

 } = request.body;
const filename = request.file ? request.file.filename : null;

try {
  
  console.log('📦 Dados recebidos:', {
    name,
    price,
    priceType: typeof price,
    category_id
    ,
    filename,
  });

  const newProduct = await Product.create({
    name,
    price: parseInt(price, 10),
    category_id,
    path: filename,
  });

  console.log('✅ Produto criado:', newProduct);
  return response.status(201).json(newProduct);
} catch (err) {
  console.error(err);
  return response.status(500).json({ error: 'Internal server error' });
}
  }
  async index(_request, response) {
    const products = await Product.findAll();

    
    return response.status(200).json(products);
  }
}
  
export default new productController();
