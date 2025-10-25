const { User } = require("../models");
class UserControler {


    // get all users
    //http://localhost:8001/users
    async getAllUsers(req, res) {
        try {
      let { limit = 10, offset = 0, search = '', sortKey = 'id', sortOrder = 'ASC', filter } = req.query;
      limit = parseInt(limit);
      offset = parseInt(offset);
      let where = { deleted: false };

      if (search) {
        where[Op.or] = [
          { name: { [Op.like]: `%${search}%` } },
          { email: { [Op.like]: `%${search}%` } }
        ];
      }

      if (filter) {
        const [key, value] = filter.split(':');
        if (key === 'enabled') where.enabled = value === 'true';
      }

      const users = await User.findAll({
        where,
        limit,
        offset,
        order: [[sortKey, sortOrder.toUpperCase()]]
      });

      const total = await User.count({ where });

      res.json({
        total,
        limit,
        offset,
        data: users
      });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }

        // const user = await User.findAll();
        // try {
        //     if (!user || user.deleted) return res.status(404).json({ error: "Users not found" });
        //     res.json(user);
        // } catch (err) {
        //     res.status(500).json({ error: err.message });
        // }

    }

    //GET fetch by id
    //http://localhost:8001/users/id
    async getUserById(req, res) {
        const user = await User.findByPk(req.params.id);
        try {
            if (!user || user.deleted) return res.status(404).json({ error: "User not found" });
            res.json(user);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    //POST
    // http://localhost:8001/users/
    async createUser(req, res) {
        try {
            const user = await User.create(req.body);
            res.status(201).json(user);
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    }

    //PUT
    //http://localhost:8001/users/1
    async updateUserById(req, res) {
        try {
            const user = await User.findByPk(req.params.id);
            if (!user || user.deleted) return res.status(404).json({ error: 'User not found' });
            await user.update(req.body);
            res.json(user);
        } catch (err) {
            res.status(400).json({ error: err.message })
        }
    }

    //DELETE 
    //http://localhost:8001/users/3
    async deleteUserById(req, res) {
        try {
            const user = await User.findByPk(req.params.id);
            if (!user || user.deleted) return res.status(404).json({ error: "User not found" });

            await user.update({ deleted: true });
            res.json({ message: 'user deleted successfully' });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
}

module.exports = new UserControler();
