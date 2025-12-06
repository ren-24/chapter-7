import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import classes from "./Home.module.css";

type Post = {
  id: number;
  title: string;
  thumbnailUrl: string;
  createdAt: string;
  categories: string[];
  content: string;
}

export default function Page() {
  const [post, setPost] = useState<Post | null>(null)
  const [isLoading, setIsLoading] = useState(true);
  const { id } = useParams()

  useEffect(() => {
    const fetcher = async () => {
      try {
        const res = await fetch(
          `https://1hmfpsvto6.execute-api.ap-northeast-1.amazonaws.com/dev/posts/${id}`
        );
        const { post } = await res.json();
        setPost(post);
      } catch (error) {
        console.error("データ取得エラー")
      } finally {
        setIsLoading(false);
      }
    }
    fetcher()
  }, [id])

  if (isLoading) {
    return <div>読み込み中...</div>
  }
  if (!post) {
    return <div>記事が見つかりません。</div>
  }

  return (
    <div className={classes.container}>
      <img className={classes.img} src={post.thumbnailUrl} />
      <div className={classes.flex}>
        <div className={classes.date}>{post.createdAt}</div>
        <div>
          {post.categories.map(category => (
            <span key={category} className={classes.category}>{category}</span>
          ))}
        </div>
      </div>
      <h1 className={classes.title}>{post.title}</h1>
      <div className={classes.content} dangerouslySetInnerHTML={{ __html: post?.content ?? "" }}></div>
    </div>
  );
}
