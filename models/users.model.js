const {v4: uuidv4} = require("uuid");
const users = [
    {
        id: uuidv4(),
        username: "md. akter hossain",
        email: "mdakterhossain997@gmail.com",
    },
    {
        id: uuidv4(),
        username: "md. kamal hossain",
        email: "mdkamalhossain997@gmail.com",
    },
];
module.exports = users;
