import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import { Article } from "../models/Article";

export const ArticleCard = ({ article }: { article: Article }) => {
  return (
    <View style={styles.card}>
      <Image source={{ uri: article.image }} style={styles.image} />
      <Text style={styles.title}>{article.title}</Text>
      <Text style={styles.description}>{article.description}</Text>
      <Text style={styles.source}>{article.source}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 15,
    marginVertical: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5
  },
  image: {
    height: 180,
    borderRadius: 10,
    marginBottom: 10
  },
  title: {
    fontSize: 18,
    fontWeight: "bold"
  },
  description: {
    color: "#555",
    marginVertical: 5
  },
  source: {
    fontSize: 12,
    color: "#888"
  }
});