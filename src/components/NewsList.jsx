import styled from "styled-components"
import { useEffect, useState } from "react";
import axios from "axios";
import NewsItem from "./NewsItem";

const NewsListBlock = styled.div`
  box-sizing: border-box;
  padding-bottom: 3rem;
  width: 768px;
  margin: 0 auto;
  margin-top: 2rem;
  @media screen and (max-width: 768px) {
    width: 100%;
    padding-left: 1rem;
    padding-right: 1rem;
  }
`;

// const sampleArticle = {
//   title: "제목",
//   description: "내용",
//   url: "https://google.com",
//   urlToImage: "https://via.placeholder.com/106"
// }

const NewsList = ({ category }) => {
  const [articles, setArticles] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const query = category === "all" ? "" : `&category=${category}`;
        const url = `https://newsapi.org/v2/top-headlines?country=us${query}&apiKey=fb127a26b49549b89cc5eac9d6753bfb`
        const response = await axios.get(url);
        console.log(response.data)
        setArticles(response.data.articles);
      } catch (e) {
        console.log(e)
      }
      setLoading(false);
    };
    fetchData()
  }, [])

  if (loading) {
    return <NewsListBlock>로딩 중...</NewsListBlock>
  }
  if (!articles) {
    console.log("데이터 없음");
    return <NewsListBlock>데이터가 없습니다.</NewsListBlock>;
  }

  return (
    <NewsListBlock>
      {articles.map((article) => {
        return <NewsItem key={article.url} article={article} />
      })}
    </NewsListBlock>
  )
}

export default NewsList