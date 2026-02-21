

export default function Sidebar({ posts, activePost, onPostChange }) {


    const postsList = posts.map(post =>
        <div key={post.id} className="post" onClick = {onPostChange}>

            <header> {post.title} </header>
            <div> {posts.tags}</div>
            <span> {post.reactions.likes}</span>
            <span> {post.reactions.dislikes}</span>
        </div>

    )


    return (
        <ul>
            {postsList}
        </ul>

    )
}