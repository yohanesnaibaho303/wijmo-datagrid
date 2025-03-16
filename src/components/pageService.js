import axios from "axios";

class PageService {
  constructor() {
    console.log("Service is running")
    // Hardcoded authentication token
    this.authToken = "YOUR_HARDCODED_AUTH_TOKEN";

    // Create an Axios instance with the base URL and auth headers
    this.apiClient = axios.create({
      baseURL: "https://67d6c4f4286fdac89bc2ee6a.mockapi.io/api/test",
      headers: {
        Authorization: `Bearer ${this.authToken}`,
      },
    });
  }

  // Async method to get equipment info
  async getEquipmentInfo() {
    const response = await this.apiClient.get("/EquipmentInfo");
    return response;
  }
}

export default PageService;
