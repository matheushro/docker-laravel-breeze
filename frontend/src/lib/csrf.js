const { default: axios } = require("./axios");

const csrf = () => axios.get('/sanctum/csrf-cookie')


export default csrf;