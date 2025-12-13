function Try({ posts }) {
  return (
    <ul>
      {posts.map((post) => (
        // Tambahkan key unik
        <li key={post.id}>{post.email}</li>
      ))}
    </ul>
  );
}

export async function getStaticProps() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/comments");
    const posts = await res.json();

    return {
      props: {
        posts,
      },
    };
  } catch (error) {
    console.error("Fetch error:", error);

    // Pastikan tetap mengembalikan props agar build tidak gagal
    return {
      props: {
        posts: [],
      },
    };
  }
}

export default Try;
