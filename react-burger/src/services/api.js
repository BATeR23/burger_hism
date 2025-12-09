const API_BASE_URL = 'http://127.0.0.1:8000/api'; 

class ApiService {
  constructor(baseURL) {
    this.baseURL = baseURL;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    
    const config = {
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      ...options
    };

    try {
      const response = await fetch(url, config);     
      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }
  async getAllIngredients() {
    return this.request('/ingredients');
  }
  async getIngredientById(id) {
    return this.request(`/ingredients/${id}`);
  }
  async getIngredientsByType(type) {
    return this.request(`/ingredients/type/${type}`);
  }
}
export const apiService = new ApiService(API_BASE_URL);
export const ingredientsAPI = {
  getAllIngredients: () => apiService.getAllIngredients(),
  getIngredientsByType: (type) => apiService.getIngredientsByType(type)
};