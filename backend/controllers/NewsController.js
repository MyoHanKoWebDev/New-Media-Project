const News = require("../models/News");
const mongoose = require("mongoose");

const NewsController = {
  index: async (req, res) => {
    //http://localhost:5173?page=1

    let page = req.query.page;
    let limit = 5;

    let news = await News.find()
      .skip((page - 1) * limit)
      .limit(limit)
      .sort({ createdAt: -1 });

    let totalNewsCount = await News.countDocuments();
    let totalPageCount = Math.ceil(totalNewsCount / limit)

    let dataLink = {
      previousPage: page == 1 ? false : true,
      nextPage: totalPageCount == page ? false : true,
      currentPage: page,
      loopPage: [],
    };

    for (i = 0; i < totalPageCount; i++) {
      dataLink.loopPage.push({ loopNum: i + 1 })
    }

    let response = {
      dataLink : dataLink,
      data : news
    }

    return res.status(200).json(response);
  },
  create: async (req, res) => {
    const { title, description, author, type } = req.body;

    const news = await News.create({
      title,
      description,
      author,
      type,
    });

    return res.json({ news });
  },
  show: async (req, res) => {
    try {
      let id = req.params.id;

      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ message: "Not a valid id..." });
      }
      let newDetail = await News.findById(id);

      if (!newDetail) {
        return res.status(400).json({ message: "There is no news..." });
      }
      return res.status(200).json(newDetail);
    } catch (e) {
      return res.status(500).json({ message: "Internal Server Error..." });
    }
  },
  delete: async (req, res) => {
    try {
      let id = req.params.id;

      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ message: "Not a valid id..." });
      }
      let newDelete = await News.findByIdAndDelete(id);

      if (!newDelete) {
        return res.status(400).json({ message: "There is no news..." });
      }
      return res
        .status(200)
        .json({ data: newDelete, message: "Delete Success" });
    } catch (e) {
      return res.status(500).json({ message: "Internal Server Error..." });
    }
  },
  update: async (req, res) => {
    try {
      let id = req.params.id;

      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ message: "Not a valid id..." });
      }
      let newUpdate = await News.findByIdAndUpdate(id, { ...req.body });

      if (!newUpdate) {
        return res.status(400).json({ message: "There is no news..." });
      }

      let upData = await News.findById(id);

      return res.status(200).json({ data: upData, message: "Update Success" });
    } catch (e) {
      return res.status(500).json({ message: "Internal Server Error..." });
    }
  },
};

module.exports = NewsController;
