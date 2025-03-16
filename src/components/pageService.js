import axios from "axios";

const url = 'https://67d6c4f4286fdac89bc2ee6a.mockapi.io/api/test/EquipmentInfo'

import { BaseService, SessionService } from "ecm_app_commonlib";
import axios from "axios";

export default class CreateEquipService {
    constructor() {
        console.log("🚀 EquipService Initialized!");
      }

      async getAll(){
        try {
            const response = axios.get(url)
        } catch (error) {
            console.log("error when fetching", error)
            return []
        }
      }
    }