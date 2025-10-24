import { Model, DataTypes, Sequelize } from 'sequelize';

class Product extends Model {
  static init(sequelize) {
    super.init(
      {
        name: DataTypes.STRING,
        price: DataTypes.FLOAT,
        category: DataTypes.STRING,
        path: DataTypes.STRING,
        url:{
          type: Sequelize.VIRTUAL,
          get(){
            return`http://localhost:3001/products-file/${this.path}`;
          }
        }
      },
      {
        sequelize,
        tableName: 'products',
        timestamps: true,
        underscored:false, 
      }
    );
  }
}

export default Product;

