import React from 'react';

const styles = {
    container: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
        gap: "16px",
        padding: "20px",
    },
    card: {
        backgroundColor: "#1f1f1f",
        color: "#fff",
        padding: "16px",
        borderRadius: "8px",
        border: "1px solid #333",
        transition: "0.2s",
    },
    title: {
        margin: 0,
        fontSize: "18px",
        fontWeight: "600",
        lineHeight: "1.3"
    },
    id: {
        opacity: 0.6,
        fontSize: "14px",
        marginTop: "8px"
    },
};
function BlogPost({posts}) {
    return (
        <div style={styles.container}>
            {posts.map((post) => (
                <div key={post.id} style={styles.card}>
                    <h3 style={styles.title}>{post.title}</h3>
                    <p style={styles.id}>ID: {post.id}</p>
                </div>
            ))}
        </div>
    );
}

export default BlogPost;