import { teaService, initDatabase, addSampleData } from '@/lib/database';

// Initialize database on import
initDatabase();
addSampleData();

// API service for teas
export const teaAPI = {
  // Get all teas
  getAllTeas() {
    try {
      const teas = teaService.getAll();
      return { success: true, data: teas };
    } catch (error) {
      console.error('Error fetching teas:', error);
      return { success: false, error: error.message };
    }
  },

  // Get featured teas
  getFeaturedTeas() {
    try {
      const teas = teaService.getFeatured();
      console.log('Featured teas from service:', teas);
      return { success: true, data: teas };
    } catch (error) {
      console.error('Error fetching featured teas:', error);
      return { success: false, error: error.message };
    }
  },

  // Get tea by ID
  async getTeaById(id) {
    try {
      const tea = teaService.getById(id);
      if (!tea) {
        return { success: false, error: 'Tea not found' };
      }
      return { success: true, data: tea };
    } catch (error) {
      console.error('Error fetching tea:', error);
      return { success: false, error: error.message };
    }
  },

  // Create new tea
  async createTea(teaData) {
    try {
      const tea = teaService.create(teaData);
      return { success: true, data: tea };
    } catch (error) {
      console.error('Error creating tea:', error);
      return { success: false, error: error.message };
    }
  },

  // Update tea
  async updateTea(id, teaData) {
    try {
      const tea = teaService.update(id, teaData);
      if (!tea) {
        return { success: false, error: 'Tea not found' };
      }
      return { success: true, data: tea };
    } catch (error) {
      console.error('Error updating tea:', error);
      return { success: false, error: error.message };
    }
  },

  // Delete tea
  async deleteTea(id) {
    try {
      const result = teaService.delete(id);
      if (result.changes === 0) {
        return { success: false, error: 'Tea not found' };
      }
      return { success: true, message: 'Tea deleted successfully' };
    } catch (error) {
      console.error('Error deleting tea:', error);
      return { success: false, error: error.message };
    }
  },

  // Search teas
  async searchTeas(query) {
    try {
      const teas = teaService.search(query);
      return { success: true, data: teas };
    } catch (error) {
      console.error('Error searching teas:', error);
      return { success: false, error: error.message };
    }
  },

  // Get teas by origin
  async getTeasByOrigin(origin) {
    try {
      const teas = teaService.getByOrigin(origin);
      return { success: true, data: teas };
    } catch (error) {
      console.error('Error fetching teas by origin:', error);
      return { success: false, error: error.message };
    }
  },

  // Get teas by type
  async getTeasByType(type) {
    try {
      const teas = teaService.getByType(type);
      return { success: true, data: teas };
    } catch (error) {
      console.error('Error fetching teas by type:', error);
      return { success: false, error: error.message };
    }
  }
};

export default teaAPI;
