import { Model, DataTypes, Sequelize } from 'sequelize';

class Category extends Model {
  static init(sequelize) {
    super.init(
      {
        name: DataTypes.STRING,
        path: DataTypes.STRING,
           url:{
          type: Sequelize.VIRTUAL,
          get(){
            return`http://localhost:3001/category-file/${this.path}`;
          }
        }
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

