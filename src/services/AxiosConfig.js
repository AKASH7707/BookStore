import axios from "axios"

const axiosConfig = async (method, url, data, headers) => {
    let configObj = {method, url, data, headers }
    return await axios(configObj).then((res) => {
        return res;
    }).catch((err) => {
        return err;
    })
}

export default axiosConfig