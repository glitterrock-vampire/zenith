// Mock database for browser demo - using localStorage instead of SQLite

// Mock database storage
let mockDatabase = {
  teas: [
    {
      id: 1,
      name: "Jade Dragon Green",
      origin: "China",
      type: "Green",
      description: "A delicate green tea with subtle floral notes",
      flavor_notes: "Floral, grassy, smooth",
      price: 1200,
      image_url: "/images/jade-dragon.svg",
      featured: 1,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    },
    {
      id: 2,
      name: "Kyoto Matcha",
      origin: "Japan", 
      type: "Green",
      description: "Premium ceremonial grade matcha from Uji",
      flavor_notes: "Umami, vegetal, creamy",
      price: 2500,
      image_url: "/images/kyoto-matcha.svg",
      featured: 1,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    },
    {
      id: 3,
      name: "Assam Breakfast",
      origin: "India",
      type: "Black", 
      description: "Strong, robust black tea perfect for mornings",
      flavor_notes: "Malty, brisk, full-bodied",
      price: 800,
      image_url: "/images/assam-breakfast.svg",
      featured: 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    },
    {
      id: 4,
      name: "Ceylon Supreme",
      origin: "Sri Lanka",
      type: "Black",
      description: "Bright and citrusy high-grown Ceylon tea",
      flavor_notes: "Citrus, bright, crisp",
      price: 950,
      image_url: "/images/ceylon-supreme.svg",
      featured: 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    },
    {
      id: 5,
      name: "Jade Oolong",
      origin: "Taiwan",
      type: "Oolong",
      description: "Lightly oxidized oolong with buttery notes",
      flavor_notes: "Buttery, floral, smooth",
      price: 1800,
      image_url: "/images/jade-oolong.svg",
      featured: 1,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }
  ]
};

// Initialize database (mock version for browser)
export function initDatabase() {
  console.log('Mock database initialized successfully');
  return true;
}

// Tea CRUD operations (mock version)
export const teaService = {
  // Get all teas
  getAll() {
    return [...mockDatabase.teas].map(tea => ({
      ...tea,
      featured: tea.featured === 1
    })).sort((a, b) => 
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
  },

  // Get featured teas
  getFeatured() {
    return mockDatabase.teas
      .filter(tea => tea.featured === 1)
      .map(tea => ({
        ...tea,
        featured: tea.featured === 1
      }))
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  },

  // Get tea by ID
  getById(id) {
    const tea = mockDatabase.teas.find(tea => tea.id === parseInt(id));
    return tea ? {
      ...tea,
      featured: tea.featured === 1
    } : null;
  },

  // Create new tea
  create(teaData) {
    const newTea = {
      id: Math.max(...mockDatabase.teas.map(t => t.id)) + 1,
      ...teaData,
      featured: teaData.featured ? 1 : 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    mockDatabase.teas.push(newTea);
    return newTea;
  },

  // Update tea
  update(id, teaData) {
    const index = mockDatabase.teas.findIndex(tea => tea.id === parseInt(id));
    if (index === -1) return null;
    
    mockDatabase.teas[index] = {
      ...mockDatabase.teas[index],
      ...teaData,
      featured: teaData.featured ? 1 : 0,
      updated_at: new Date().toISOString()
    };
    return mockDatabase.teas[index];
  },

  // Delete tea
  delete(id) {
    const index = mockDatabase.teas.findIndex(tea => tea.id === parseInt(id));
    if (index === -1) return { changes: 0 };
    
    mockDatabase.teas.splice(index, 1);
    return { changes: 1 };
  },

  // Search teas
  search(query) {
    const searchTerm = query.toLowerCase();
    return mockDatabase.teas
      .filter(tea => 
        tea.name.toLowerCase().includes(searchTerm) ||
        (tea.description && tea.description.toLowerCase().includes(searchTerm)) ||
        (tea.flavor_notes && tea.flavor_notes.toLowerCase().includes(searchTerm))
      )
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  },

  // Get teas by origin
  getByOrigin(origin) {
    return mockDatabase.teas
      .filter(tea => tea.origin === origin)
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  },

  // Get teas by type
  getByType(type) {
    return mockDatabase.teas
      .filter(tea => tea.type === type)
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  }
};

// Add sample data (already included in mock database)
export function addSampleData() {
  console.log('Sample data already loaded in mock database');
}

export default mockDatabase;
