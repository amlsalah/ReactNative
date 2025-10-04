import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { addFavorite, removeFavorite } from "../redux/favoritesSlice";

export default function MovieCard({ movie, onPress }) {
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorites);

  if (!movie) return null;

  const isFavorite = favorites.some((fav) => fav.id === movie.id);

  const toggleFavorite = () => {
    if (isFavorite) {
      dispatch(removeFavorite(movie.id));
    } else {
      dispatch(addFavorite(movie));
    }
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      {movie.poster_path ? (
        <Image
          source={{ uri: `https://image.tmdb.org/t/p/w200${movie.poster_path}` }}
          style={styles.poster}
        />
      ) : (
        <View style={[styles.poster, styles.noPoster]}>
          <Text>No Image</Text>
        </View>
      )}
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>
          {movie.title}
        </Text>
   
        <TouchableOpacity onPress={toggleFavorite}>
          <Text style={[styles.favorite, isFavorite && styles.favActive]}>  
            {isFavorite ? "❤️ Remove" : "🤍 Add Favorite"} 
          </Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    marginVertical: 8,
    marginHorizontal: 12,
    borderRadius: 12,
    overflow: "hidden",
    elevation: 3,
  },
  poster: {
    width: 100,
    height: 150,
  },
  noPoster: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#eee",
  },
  info: {
    flex: 1,
    padding: 10,
    justifyContent: "center",
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 6,
  },
  favorite: {
    fontSize: 14,
    color: "#555",
  },
  favActive: {
    color: "red",
    fontWeight: "bold",
  },
});

