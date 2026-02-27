const MOCK_DATA = {
  requests: [
    { id: 1, title: "Laptop Repair", status: "Pending", user: "John Doe" },
    { id: 2, title: "Software License", status: "Approved", user: "Jane Smith" },
  ]
};

export const api = {
  login: async (credentials) => ({ user: "Admin", token: "12345" }),
  getRequests: async () => MOCK_DATA.requests,
  submitRequest: async (data) => ({ ...data, id: Date.now(), status: "Pending" }),
  updateStatus: async (id, status) => ({ id, status })
};