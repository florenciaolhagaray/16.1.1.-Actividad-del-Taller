async function fetchPosts() {
  const url = 'https://jsonplaceholder.typicode.com/posts';

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const posts = await response.json();

    posts.slice(0, 5).forEach(post => {
      console.log(`ID: ${post.id}`);
      console.log(`Título: ${post.title}`);
      console.log(`Contenido: ${post.body}`);
      console.log('---');
    });

  } catch (error) {
    console.error('Error al obtener datos:', error);
  }
}

fetchPosts();
