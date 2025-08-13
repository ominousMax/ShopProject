const sequelize = require("../dataBase");
const {DataTypes} = require("sequelize");

const User = sequelize.define(`user`, {
    id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
    email: {type: DataTypes.STRING, unique: true},
    password: {type: DataTypes.STRING},
    role: {type: DataTypes.STRING, defaultValue: `USER`},
})
const Cart = sequelize.define(`cart`, {
    id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
})
const ItemsCart = sequelize.define(`items_cart`, {
    id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
})
const Item = sequelize.define(`item`, {
    id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
    name: {type: DataTypes.STRING, unique: true, allowNull: false},
    price: {type: DataTypes.INTEGER, allowNull: false},
    rating: {type: DataTypes.INTEGER, defaultValue: 0},
    image: {type: DataTypes.STRING, allowNull: false},
})
const Type = sequelize.define(`type`, {
    id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
    name: {type: DataTypes.STRING, unique: true, allowNull: false},
})
const Brand = sequelize.define(`brand`, {
    id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
    name: {type: DataTypes.STRING, unique: true, allowNull: false},
})
const Rating = sequelize.define(`rating`, {
    id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
    grade: {type: DataTypes.INTEGER, allowNull: false},
})
const ItemInfo = sequelize.define(`item_info_table`, {
    id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
    title: {type: DataTypes.STRING, allowNull: false},
    description: {type: DataTypes.STRING, allowNull: false},
})
const TypeBrand = sequelize.define(`type_brand`, {
    id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
})

User.hasOne(Cart);
Cart.belongsTo(User);

User.hasMany(Rating);
Rating.belongsTo(User);

Cart.hasMany(ItemsCart);
ItemsCart.belongsTo(Cart);

Item.hasMany(ItemsCart);
ItemsCart.belongsTo(Item);

Item.hasMany(ItemInfo, {as: `info`});
ItemInfo.belongsTo(Item);

Item.hasMany(Rating);
Rating.belongsTo(Item);

Type.hasOne(Item);
Item.belongsTo(Type);

Brand.hasOne(Item);
Item.belongsTo(Brand);

Brand.belongsToMany(Type, {through: TypeBrand});
Type.belongsToMany(Brand, {through: TypeBrand});

module.exports = {
    User,
    Cart,
    ItemsCart,
    Item,
    Type,
    Brand,
    Rating,
    ItemInfo,
    TypeBrand,
}
