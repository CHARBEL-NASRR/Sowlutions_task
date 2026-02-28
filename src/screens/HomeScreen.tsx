import React, { useEffect, useState } from "react";
import { View, FlatList, TextInput, StyleSheet } from "react-native";
import { ArticleCard } from "../components/ArticleCard";
import { NewsViewModel } from "../viewmodels/NewsViewModel";
import { Article } from "../models/Article";

export const HomeScreen = () => {
  const viewModel = new NewsViewModel();
  const [articles, setArticles] = useState<Article[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    viewModel.loadNews(10).then(setArticles);
  }, []);

  const handleSearch = async () => {
    const results = await viewModel.search(search);
    setArticles(results);
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Search news..."
        value={search}
        onChangeText={setSearch}
        onSubmitEditing={handleSearch}
        style={styles.input}
      />

      <FlatList
        data={articles}
        keyExtractor={(item) => item.url}
        renderItem={({ item }) => <ArticleCard article={item} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#F4F6FA"
  },
input: {
  backgroundColor: "#fff",
  borderRadius: 10,
  padding: 12,
  marginBottom: 15,
  elevation: 3,
  color: "#000",
}
});