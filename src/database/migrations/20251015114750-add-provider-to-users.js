export async function up(queryInterface, Sequelize) {
  await queryInterface.addColumn('users', 'provider', {
    type: Sequelize.BOOLEAN,
    defaultValue: false,
    allowNull: false,
  });
}

export async function down(queryInterface) {
  await queryInterface.removeColumn('users', 'provider');
}
