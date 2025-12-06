import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import classes from "./Home.module.css";

type Posts = {
  id: number;
  title: string;
  thumbnailUrl: string;
  createdAt: string;
  categories: string[];
  content: string;
}

export default function Home() {
  const [posts, setPosts] = useState<Posts[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetcher = async () => {
      try {
        const res = await fetch(
          "https://1hmfpsvto6.execute-api.ap-northeast-1.amazonaws.com/dev/posts"
        );
        const data = await res.json();
        setPosts(data.posts);
      } finally {
        setIsLoading(false);
      }
    };
    fetcher();
  }, []);

  if (isLoading) {
    return <div>読み込み中...</div>;
  }

  return (
    <div className={classes.container}>
      {posts.map(elem => (
        <Link to={`/posts/${elem.id}`} key={elem.id}>
          <div className={classes.box}>
            <div className={classes.flex}>
              <div className={classes.date}>{elem.createdAt}</div>
              <div>
                {elem.categories.map(category =>
                  <span key={category} className={classes.category}>{category}</span>
                )}
              </div>
            </div>
            <h1 className={classes.title}>{elem.title}</h1>
            <div className={classes.content} dangerouslySetInnerHTML={{ __html: elem.content }}></div>
          </div>
        </Link>
      ))}
    </div>
  );
}