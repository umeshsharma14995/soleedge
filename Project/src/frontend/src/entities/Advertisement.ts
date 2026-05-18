export class Advertisement {
  static async list(sort?: string) {
    // Mock data for now
    return [
      {
        id: 1,
        title: 'Sample Ad',
        description: 'This is a sample advertisement',
        image_url: '/assets/generated/product-1.dim_600x600.jpg',
        video_url: '',
        link_url: 'https://example.com',
        position: 'homepage',
        is_active: true,
        created_date: new Date().toISOString(),
      }
    ];
  }

  static async create(data: any) {
    // Mock create
    console.log('Creating ad:', data);
    return { id: Date.now(), ...data };
  }

  static async update(id: number, data: any) {
    // Mock update
    console.log('Updating ad:', id, data);
    return { id, ...data };
  }

  static async delete(id: number) {
    // Mock delete
    console.log('Deleting ad:', id);
    return true;
  }
}