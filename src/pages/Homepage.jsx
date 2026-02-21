import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import MainPost from '../components/MainPost';


const API_URL = "https://dummyjson.com/posts?limit=10";

export default function Homepage() {

    const [posts, setPosts] = useState([]);
    const [selectedPost, setSelectedPost] = useState([]);


    
    const [activePost, setIsActivePost] = useState(false);

    // keep track of the reactions and likes up here 

    const onPostChange = (id) => {
        const clickedPost = posts.filter(post => post.id === id)

        setSelectedPost(clickedPost);
    }

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await fetch(API_URL);
                const result = await response.json();
                console.log(result.posts);
                setPosts(result.posts);
            } catch (error) {
                console.error(error);
            }
        }

        fetchPosts();
    }, [])


    return (
        <div className='HomePage'>

            {/* Header */}

            <Sidebar posts = {posts} activePost = {activePost} onPostChange = {onPostChange}/>
            {/* <MainPost post = {post} />  */}

            {/* Footer */}

        </div>
    )

}