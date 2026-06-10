import api from './api';

export const uploadImage = async (file, bucket = 'images') => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('bucket', bucket);

  try {
    const response = await api.post('/storage/upload', formData);
    return response.data.url;
  } catch (error) {
    console.error('Error uploading image:', error);
    throw error;
  }
};
