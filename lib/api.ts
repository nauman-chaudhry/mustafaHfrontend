const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export const api = {
  async get(endpoint: string) {
    const response = await fetch(`${API_URL}${endpoint}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch ${endpoint}`);
    }
    return response.json();
  },

  async post(endpoint: string, data: any) {
    const response = await fetch(`${API_URL}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      throw new Error(`Failed to post ${endpoint}`);
    }
    return response.json();
  },
};

export const getHero = () => api.get('/hero');
export const getAbout = () => api.get('/about');
export const getEducation = () => api.get('/education');
export const getServices = () => api.get('/services');
export const getLocations = () => api.get('/locations');
export const getTestimonials = () => api.get('/testimonials');
export const getNews = () => api.get('/news');
export const getContact = () => api.get('/contact');
export const submitContact = (data: any) => api.post('/contact', data);
export const getWorkExperience = () => api.get('/work-experience');

