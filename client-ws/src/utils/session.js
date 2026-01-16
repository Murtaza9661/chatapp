const getJwt = () => JSON.parse(sessionStorage.getItem("token")) || {};

const setJwt = (token) => sessionStorage.setItem("token", JSON.stringify(token));

export { getJwt, setJwt };
