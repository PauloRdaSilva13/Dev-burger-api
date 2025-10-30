import { Model, DataTypes, Sequelize } from 'sequelize';

class Product extends Model {
  static init(sequelize) {
    super.init(
      {
        name: DataTypes.STRING,
        price: DataTypes.FLOAT,
        path: DataTypes.STRING,
        offer:DataTypes.BOOLEAN,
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
    return this;
    

  }
  static associate(models) {
    this.belongsTo(models.Category, {
       foreignKey: 'category_id',
        as: 'category'
       });
  }
}

export default Product;

