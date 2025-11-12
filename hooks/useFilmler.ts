import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getMovies,
  getMovieDetail,
  addMovie,
  updateMovie,
  deleteMovie,
} from '../services/filmApi'; 
import { Movie, MovieData } from '../types'; 

// Tüm filmleri getir ve cache'le
export const useMovies = () => {
  return useQuery<Movie[], Error>({
    queryKey: ['movies'],
    queryFn: getMovies,
  });
};

// Belirtilen ID'deki filmi getir
export const useMovieDetail = (id: string) => {
  return useQuery<Movie, Error>({
    queryKey: ['movies', id],
    queryFn: () => getMovieDetail(id),
    enabled: !!id,
  });
};

// Yeni film ekle ve listeyi güncelle
export const useAddMovie = () => {
  const queryClient = useQueryClient();
  return useMutation<Movie, Error, Omit<MovieData, 'image'>>({
    mutationFn: addMovie,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['movies'] });
    },
  });
};

// Mevcut filmi güncelle
export const useUpdateMovie = () => {
  const queryClient = useQueryClient();
  return useMutation<Movie, Error, { id: string } & MovieData>({
    mutationFn: updateMovie,
    onSuccess: (updatedMovie) => {
      queryClient.invalidateQueries({ queryKey: ['movies'] });
      queryClient.setQueryData(['movies', updatedMovie.id], updatedMovie);
    },
  });
};

// Filmi sil ve listeyi güncelle
export const useDeleteMovie = () => {
  const queryClient = useQueryClient();
  return useMutation<string, Error, string>({
    mutationFn: deleteMovie,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['movies'] });
    },
  });
};