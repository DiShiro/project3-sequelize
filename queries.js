const { Op } = require('sequelize');
const { sequelize, Category, Product } = require('./models');

async function runQueries() {
    await sequelize.sync();

    const searchProduct = await Product.findAll({
        where: { name: { [Op.like]: '%Ноутбук%' } }
    });
    console.log('\n 1. Поиск товара по названию (Op.like):');
    searchProduct.forEach(p => console.log(`- ${p.name}`));

    const productById = await Product.findByPk(1);
    console.log('\n 2. Товар по ID:');
    console.log(`Название: ${productById.name}, Цена: ${productById.price}`);

    const productsWithCategories = await Product.findAll({
        include: Category 
    });
    console.log('\n 3. Все товары с категориями:');
    productsWithCategories.forEach(product => {
        console.log(`Товар: ${product.name} | Категория: ${product.Category.name}`);
    });

    const expensiveProducts = await Product.findAll({
        where: {
            price: { [Op.gt]: 1000 }
        }
    });
    console.log('\n 4. Товары дороже 1000:');
    expensiveProducts.forEach(product => {
        console.log(`Товар: ${product.name} | Цена: ${product.price}`);
    });


    console.log('\n 5. Создание нового товара:');
    const newProduct = await Product.create({
        name: 'Наушники',
        price: 2000.00,
        categoryId: 1
    });
    console.log(`Успешно создан товар: ${newProduct.name} с ID ${newProduct.id}`);
}

runQueries();