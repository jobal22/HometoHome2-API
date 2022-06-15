const UsersService = {
  getAllUsers(knex) {
    return knex.select("*").from("hometohome3_users");
  },
  insertUser(knex, newUser) {
    return knex
      .insert(newUser)
      .into("hometohome3_users")
      .returning("*")
      .then((rows) => {
        return rows[0];
      });
  },
  getByUsername(knex, username) {
    return knex
      .from("hometohome3_users")
      .select("*")
      .where("username", username)
      .first();
  },
  deleteUser(knex, id) {
    return knex("hometohome3_users").where({ id }).delete();
  },
  updateUser(knex, id, newUserFields) {
    return knex("hometohome3_users").where({ id }).update(newUserFields);
  },
};

module.exports = UsersService;
