
export default function MainPost({post}) {

    

    return (
        <div className= "MainPost">
            <header> {post.title} </header>
            <div> {post.body} </div>
            <div> {post.tags} </div>
            <button> {post.reactions.likes}</button>
            <button> {post.reactions.dislikes}</button>
        </div>

    )

}