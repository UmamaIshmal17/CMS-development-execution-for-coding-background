import client from './client';

// Generic CRUD helpers reused for blog, services, and careers.
// `resource` is the URL segment, e.g. 'blog' | 'services' | 'careers'
export const contentApi = (resource) => ({
  list: (params) => client.get(`/${resource}`, { params }).then((r) => r.data),
  getOne: (id) => client.get(`/${resource}/${id}`).then((r) => r.data),
  create: (payload) => client.post(`/${resource}`, payload).then((r) => r.data),
  update: (id, payload) => client.patch(`/${resource}/${id}`, payload).then((r) => r.data),
  remove: (id) => client.delete(`/${resource}/${id}`),
});

export const blogApi = contentApi('blog');
export const servicesApi = contentApi('services');
export const careersApi = contentApi('careers');

export const usersApi = {
  list: () => client.get('/users').then((r) => r.data),
  update: (id, payload) => client.patch(`/users/${id}`, payload).then((r) => r.data),
  remove: (id) => client.delete(`/users/${id}`),
};

export const mediaApi = {
  upload: (file) => {
    const form = new FormData();
    form.append('file', file);
    return client
      .post('/media/upload', form, { headers: { 'Content-Type': 'multipart/form-data' } })
      .then((r) => r.data);
  },
};
