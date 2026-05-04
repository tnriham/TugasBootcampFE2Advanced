import apiClient from "./client";

export const getMovies = async () => {
  const response = await apiClient.get("/movies");
  return response.data;
};

export const getMovieById = async (id) => {
  const response = await apiClient.get(`/movies/${id}`);
  return response.data;
};

export const createMovie = async (payload) => {
  const response = await apiClient.post("/movies", payload);
  return response.data;
};

export const updateMovie = async (id, payload) => {
  const response = await apiClient.put(`/movies/${id}`, payload);
  return response.data;
};

export const deleteMovie = async (id) => {
  const response = await apiClient.delete(`/movies/${id}`);
  return response.data;
};