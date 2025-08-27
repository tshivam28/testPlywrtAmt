class ApiUtils {

    constructor(apiContext, loginPayLoad) {
        //s
        this.apiContext = apiContext;
        this.loginPayLoad = loginPayLoad;
    }

    //s
    async getToken() {
        const loginResponse = await this.apiContext.post(
            "https://rahulshettyacademy.com/api/ecom/auth/login",
            { data: this.loginPayLoad }
        );
        //await expect(loginResponse.ok()).toBeTruthy();
        const loginResponseJson = await loginResponse.json();
        const token = loginResponseJson.token;
        console.log(token)
        return token;
    }

    async createOrder(orderPayLoad) {
        //s
        let response = {} ;
        response.token = await this.getToken();
        const orderResponse = await this.apiContext.post(
            "https://rahulshettyacademy.com/api/ecom/order/create-order",
            {
                data: orderPayLoad,
                headers: {
                    'Authorization': response.token,
                    'Content-Type': 'application/json'
                },
            }
        );
        //await expect(orderResponse.ok()).toBeTruthy();
        const orderResponseJson = await orderResponse.json();
        console.log(orderResponseJson)
        const orderId = orderResponseJson.orders[0];
        response.orderId = orderId;
        return response;
    }
}

module.exports = {ApiUtils}