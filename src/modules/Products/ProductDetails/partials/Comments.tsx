const Comments = () => {
  return (
    <div className="">
      {/* Title */}
      <h2 className="text-xl font-semibold text-gray-900 mb-6">
        Customer Comments
      </h2>

      {/* Comment Section */}
      <div className="border-b pb-4 mb-6">
        <div className="flex items-start space-x-4">
          {/* User Avatar */}
          <img
            src="https://randomuser.me/api/portraits/men/1.jpg"
            alt="User Avatar"
            className="w-12 h-12 rounded-full"
          />

          {/* Comment Content */}
          <div className="flex-1">
            <p className="text-sm font-semibold text-gray-900">John Doe</p>
            <p className="text-gray-700 mt-2">
              This product really helped me with my workflow. It is easy to use
              and very efficient. Highly recommend it!
            </p>

            {/* Reply Section */}
            <div className="mt-4 pl-6 border-l-2 border-gray-300">
              <div className="flex items-start space-x-4">
                {/* Reply Avatar */}
                <img
                  src="https://randomuser.me/api/portraits/men/2.jpg"
                  alt="Reply User Avatar"
                  className="w-10 h-10 rounded-full"
                />

                {/* Reply Content */}
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-900">Admin</p>
                  <p className="text-gray-700 mt-1">
                    Thank you for your feedback! We're glad the product has been
                    helpful to you.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add Comment Section */}
      <div className="mt-6">
        <textarea
          className="w-full p-3 border rounded-lg border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Add a comment..."
        />
        <button className="mt-4 w-full py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400">
          Post Comment
        </button>
      </div>
    </div>
  );
};

export default Comments;
