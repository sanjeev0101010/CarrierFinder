import { React, useState } from 'react'
import BlogCard from '../Components/BlogCard'
import { blogPosts } from '../Blogdata'
import BlogSearch from '../Components/BlogSearch'
import Pagination from "../Components/Pagination";
import { Outlet } from 'react-router-dom';


const Blog = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const totalPages = 1;
    return (
        <>
            <div className='md:flex md:m-10 m-2  '>


                <div className=" mb-3 md:w-3/4 grid lg:grid-cols-2  gap-4">
                    {blogPosts.map((post) => (
                        <div
                            key={post.id}
                            className=""
                        >
                            <BlogCard post={post} />
                        </div>
                    ))}

                </div>

                <BlogSearch />

            </div>
            <div>
                {/* Your blog posts here */}
                <p className="text-center">Showing page {currentPage} of {totalPages}</p>

                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={(page) => setCurrentPage(page)}
                />
            </div>

            <Outlet />
        </>
    )

}

export default Blog
