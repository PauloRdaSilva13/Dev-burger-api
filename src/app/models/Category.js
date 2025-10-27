import { Model, DataTypes, Sequelize } from 'sequelize';

class Category extends Model {
  static init(sequelize) {
    super.init(
      {
        name: DataTypes.STRING,
      },
      {
        sequelize,
        tableName: 'categories',
        timestamps: true,
        underscored:true, 
      }
    );
    return this;
  }
}

export default Category;

