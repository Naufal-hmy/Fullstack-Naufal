const users = [];
let nextId = 1;

exports.findAll = () => {
  return users;
};

exports.findById = (id) => {
  return users.find((user) => user.id === Number(id));
};

exports.create = (data) => {
  const user = {
    id: nextId++,
    name: data.name || 'Anonymous',
    email: data.email || '',
  };
  users.push(user);
  return user;
};
