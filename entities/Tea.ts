export type TeaOrigin = "Japan" | "China" | "India" | "Sri Lanka" | "Taiwan" | "Morocco" | "Kenya";

export type TeaType = "Green" | "Black" | "Oolong" | "White" | "Herbal" | "Pu-erh";

export interface Tea {
  name: string;
  origin: TeaOrigin;
  type: TeaType;
  description?: string;
  flavor_notes?: string;
  price: number;
  image_url?: string;
  featured?: boolean;
}

export class TeaEntity implements Tea {
  name: string;
  origin: TeaOrigin;
  type: TeaType;
  description?: string;
  flavor_notes?: string;
  price: number;
  image_url?: string;
  featured: boolean;

  constructor(data: {
    name: string;
    origin: TeaOrigin;
    type: TeaType;
    price: number;
    description?: string;
    flavor_notes?: string;
    image_url?: string;
    featured?: boolean;
  }) {
    this.name = data.name;
    this.origin = data.origin;
    this.type = data.type;
    this.price = data.price;
    this.description = data.description;
    this.flavor_notes = data.flavor_notes;
    this.image_url = data.image_url;
    this.featured = data.featured ?? false;
  }

  static validate(data: any): data is Tea {
    const requiredFields = ['name', 'origin', 'type', 'price'];
    const validOrigins: TeaOrigin[] = ["Japan", "China", "India", "Sri Lanka", "Taiwan", "Morocco", "Kenya"];
    const validTypes: TeaType[] = ["Green", "Black", "Oolong", "White", "Herbal", "Pu-erh"];

    // Check required fields
    for (const field of requiredFields) {
      if (!data[field]) {
        return false;
      }
    }

    // Validate origin
    if (!validOrigins.includes(data.origin)) {
      return false;
    }

    // Validate type
    if (!validTypes.includes(data.type)) {
      return false;
    }

    // Validate price
    if (typeof data.price !== 'number' || data.price < 0) {
      return false;
    }

    return true;
  }

  static create(data: any): TeaEntity | null {
    if (!TeaEntity.validate(data)) {
      return null;
    }
    return new TeaEntity(data);
  }

  toJSON(): Tea {
    return {
      name: this.name,
      origin: this.origin,
      type: this.type,
      description: this.description,
      flavor_notes: this.flavor_notes,
      price: this.price,
      image_url: this.image_url,
      featured: this.featured
    };
  }
}

export default TeaEntity;
