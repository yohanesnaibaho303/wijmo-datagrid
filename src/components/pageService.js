import axios from "axios";

class PageService {
  constructor() {
    // Hardcoded authentication token.
    this.authToken = "YOUR_HARDCODED_AUTH_TOKEN";

    // Create an Axios instance with a base URL and authorization headers.
    this.apiClient = axios.create({
      baseURL: "https://67d6c4f4286fdac89bc2ee6a.mockapi.io/api/test",
      headers: {
        Authorization: `Bearer ${this.authToken}`,
      },
    });
  }

  // GET method: Fetch equipment info.
  async getEquipmentInfo() {
    const response = await this.apiClient.get("/EquipmentInfo");
    return response;
  }

  // POST method: Create a new equipment record.
  async createEquipment(newItem) {
    const response = await this.apiClient.post("/EquipmentInfo", newItem);
    return response;
  }

  // PUT method: Update an existing equipment record.
  async updateEquipmentInfo(updatedItem) {
    // Assuming the updatedItem contains an id property.
    const response = await this.apiClient.put(`/EquipmentInfo/${updatedItem.id}`, updatedItem);
    return response;
  }
}

export default PageService;
