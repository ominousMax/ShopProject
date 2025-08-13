import axios from "axios";
import { intercept } from "mobx";

const $host = axios.create({
    baseURL: `http://localhost:1488`

});
const $authhost = axios.create({
    baseURL: `http://localhost:1488`
});
const authInterceptor = config => {
    config.headers.authorization = `Bearer ${localStorage.getItem(`token`)}`
    return config
}
$authhost.interceptors.request.use(authInterceptor)

export {
    $host, 
    $authhost
}

