const { sequelize, Category, Product } = require('./models');

async function seed() {
    await sequelize.sync({ force: true });

    const categories = await Category.bulkCreate([
        { name: 'Электроника' },
        { name: 'Одежда' },
        { name: 'Книги' }
    ]);

    await Product.bulkCreate([
        { name: 'Смартфон', price: 25000.00, categoryId: 1 },
        { name: 'Ноутбук', price: 60000.00, categoryId: 1 },
        { name: 'Футболка', price: 1500.00, categoryId: 2 },
        { name: 'Джинсы', price: 3500.00, categoryId: 2 },
        { name: 'Роман "Война и мир"', price: 1200.00, categoryId: 3 }
    ]);

    console.log('База данных успешно заполнена!');
    await sequelize.close();
}

seed();