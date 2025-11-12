import { FaSearch, FaAngleRight } from "react-icons/fa";

const BlogSearch = () => {
  return (
    <div className="w-full  md:w-1/4 px-4">
      <div className="p-4 bg-white shadow rounded-lg">
        {/* Search */}
        <h2 className="text-xl font-bold mb-3">Search</h2>
        <div className="flex items-center border border-gray-300 rounded overflow-hidden mb-6">
          <input
            type="text"
            className="flex-grow px-1 py-2 outline-none"
            placeholder="Search"
            name="search"
          />
          <button
            type="submit"
            className="\ text-black p-2  hover:bg-blue-700"
          >
            <FaSearch />
          </button>
        </div>

        {/* Categories */}
        <div className="widget">
          <h5 className="text-lg font-semibold mb-4">Categories</h5>
          <ul className="space-y-3">
            {["Jobseekers", "Employers", "General", "Interview"].map(
              (item, index) => (
                <li key={index} className="relative pl-6">
                  <span className="absolute left-0 text-blue-700 text-xs">
                    <FaAngleRight  className="mt-2"/>
                  </span>
                  <a
                    href="#"
                    className="text-gray-500 font-semibold hover:text-blue-700"
                  >
                    {item}
                  </a>
                </li>
              )
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default BlogSearch;
