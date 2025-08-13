const ErrorApi = require("../error/errorApi.js");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const {User, Cart} = require("../models/models.js");

const generateJwt = (id, email, role) => {
    return jwt.sign(
            {id, email, role},
            process.env.SECRET_KEY,
            {expiresIn: `24h`}
        )
}

class UserController{
    async registration(req, res, next){
        const {email, password, role} = req.body;
        if(!email || !password){
            return next(ErrorApi.badRequest(`Wrong email/password`));
        }
        const candidate = await User.findOne({where: {email}});
        if(candidate){
            return next(ErrorApi.badRequest(`User with this email already exists`));
        }
        const hashPassword = await bcrypt.hash(password, 3);
        const user = await User.create({email, password: hashPassword, role});
        const cart = await Cart.create({userId: user.id});
        const token = generateJwt(user.id, user.email, user.role);
        return res.json({token})
    }
    async login(req, res, next){
        const {email, password} = req.body;
        const user = await User.findOne({where: {email}});
        if(!user){
            return next(ErrorApi.internal(`User with this email already doesn't exists`));
        }
        let comparePassword = bcrypt.compareSync(password, user.password);
        if (!comparePassword){
            return next(ErrorApi.internal(`Wrong password`));
        }
        const token = generateJwt(user.id, user.email, user.role);
        return res.json({token})

    }
    async authorization(req, res, next){
        const token = generateJwt(req.user.id, req.user.email, req.user.role);
        return res.json({token})
    }
}

module.exports = new UserController();