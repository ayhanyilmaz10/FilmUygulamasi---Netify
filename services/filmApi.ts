import { storage } from '@/services/firebaseConfig';
import { db } from '@/services/firebaseConfig';
import { Movie, MovieData } from '@/types';
import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  doc,
  updateDoc,
  deleteDoc,
} from 'firebase/firestore';
import {
  ref,
  uploadBytesResumable,
  getDownloadURL,
  deleteObject,
} from 'firebase/storage';

// Resim dosyasını Firebase Storage'a yükle ve URL döndür
const uploadImageAsync = async (uri: string): Promise<string> => {
  try {
    const blob: Blob = await new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.onload = function () {
        resolve(xhr.response as Blob);
      };
      xhr.onerror = function (e) {
        reject(new TypeError('Network request failed'));
      };
      xhr.responseType = 'blob';
      xhr.open('GET', uri, true);
      xhr.send(null);
    });

    const storageRef = ref(storage, `images/movie_${Date.now()}`);
    const uploadTask = uploadBytesResumable(storageRef, blob);

    await new Promise((resolve, reject) => {
      uploadTask.on(
        'state_changed',
        null,
        (error) => {
          console.error('Upload error:', error);
          reject(error);
        },
        () => {
          resolve(null);
        }
      );
    });

    (blob as any).close();
    return await getDownloadURL(storageRef);
  } catch (error: any) {
    console.error('Image upload failed:', error);
    throw new Error(`Resim yükleme başarısız: ${error.message || 'Bilinmeyen hata'}`);
  }
};

// Yeni film oluştur ve Firestore'a kaydet
export const addMovie = async (
  movieData: Omit<MovieData, 'image'>
): Promise<Movie> => {
  let imageUrl = '';
  
  try {
    if (movieData.newImageUri) {
      imageUrl = await uploadImageAsync(movieData.newImageUri);
    }

    const { newImageUri, ...dataToSave } = movieData;
    const dataWithImage = {
      ...dataToSave,
      image: imageUrl,
    };

    const docRef = await addDoc(collection(db, 'movies'), dataWithImage);
    return { id: docRef.id, ...dataWithImage } as Movie;
  } catch (error: any) {
    console.error('Add movie error:', error);
    throw new Error(`Film oluşturulamadı: ${error.message}`);
  }
};

// Tüm filmleri Firestore'dan getir
export const getMovies = async (): Promise<Movie[]> => {
  const querySnapshot = await getDocs(collection(db, 'movies'));
  return querySnapshot.docs.map(
    (doc) =>
      ({
        id: doc.id,
        ...doc.data(),
      } as Movie)
  );
};

// Belirtilen ID'deki filmi Firestore'dan getir
export const getMovieDetail = async (id: string): Promise<Movie> => {
  const docRef = doc(db, 'movies', id);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() } as Movie;
  } else {
    throw new Error('Movie not found!');
  }
};

// Filmi Firestore'da güncelle
export const updateMovie = async ({
  id,
  ...movieData
}: { id: string } & MovieData): Promise<Movie> => {
  try {
    let imageUrl = movieData.image;

    if (movieData.newImageUri) {
      imageUrl = await uploadImageAsync(movieData.newImageUri);
    }

    const { newImageUri, ...dataToUpdate } = movieData;
    dataToUpdate.image = imageUrl;

    const docRef = doc(db, 'movies', id);
    await updateDoc(docRef, dataToUpdate);
    return { id, ...dataToUpdate } as Movie;
  } catch (error: any) {
    console.error('Update movie error:', error);
    throw new Error(`Film güncellenemedi: ${error.message}`);
  }
};

// Filmi Firestore'dan sil
export const deleteMovie = async (id: string): Promise<string> => {
  await deleteDoc(doc(db, 'movies', id));
  return id;
};