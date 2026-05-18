export class User {
  static async me() {
    // Mock user
    return {
      id: 1,
      role: 'admin',
      name: 'Admin User'
    };
  }
}