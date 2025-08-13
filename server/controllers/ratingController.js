const {Rating} = require("../models/models.js");
const errorApi = require("../error/errorApi.js");

class RatingController{
    async create(req, res){
        const {grade, userId, itemId} = req.body;
        const rating = await Rating.create({grade, userId, itemId});
        return res.json(rating);
    }
    async getAll(req, res){
        const ratings = await Rating.findAll();
        return res.json(ratings);
    }
}

module.exports = new RatingController();