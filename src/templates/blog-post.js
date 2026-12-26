import React from 'react';
import { graphql } from 'gatsby';
import Layout from '../components/layout';
import { toPost } from '../lib/post';

export const query = graphql`
  query BlogPost($id: String!) {
    markdownRemark(id: { eq: $id }) {
      html
      ...PostFields
    }
  }
`;

export function Head({ data }) {
  const post = toPost(data.markdownRemark);
  return (
    <>
      <title>{post.title}</title>
      <meta name="description" content={post.description} />
    </>
  );
}

export default function BlogPost({ data, location }) {
  const post = toPost(data.markdownRemark);
  return (
    <Layout location={location}>
<main id="main">
    <article className="post">
      <header className="page-hero post-head dark">
        <span className="reg reg--tr" aria-hidden="true">+</span>
        <div className="wrap">
          <p className="kicker">The Zone Report</p>
          <h1>{post.title}</h1>
          <p className="post-meta"><span>From the Surgehall coaches</span><span>{post.date}</span></p>
        </div>
      </header>
      <div className="zonebar"></div>

      <div className="wrap post-wrap">
        <figure className="post-lead">
          <img src={post.cover} alt={post.alt} width="800" height="500" />
        </figure>

        <div className="post-body" dangerouslySetInnerHTML={{ __html: post.content }} />

        <a className="post-back" href="/blog/"><span className="arr" aria-hidden="true">&larr;</span> Back to The Zone Report</a>
      </div>
    </article>
  </main>
    </Layout>
  );
}
