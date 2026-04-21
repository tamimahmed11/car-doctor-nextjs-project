import React from 'react';

const BlogPage = () => {
  const blogPosts = [
    {
      id: 1,
      title: 'How Often Should You Change Your Oil?',
      author: 'John Doe',
      date: 'April 15, 2026',
      excerpt: 'Learn about the importance of regular oil changes and how often you should do it to maintain your vehicle\'s health.',
      content: 'Regular oil changes are crucial for your vehicle\'s engine health. Most modern cars require an oil change every 5,000 to 7,500 miles or every 6 months, whichever comes first.',
    },
    {
      id: 2,
      title: 'Understanding Your Car\'s Warning Lights',
      author: 'Jane Smith',
      date: 'April 10, 2026',
      excerpt: 'A comprehensive guide to understanding what different warning lights on your dashboard mean.',
      content: 'Your vehicle\'s dashboard warning lights are designed to alert you about potential issues. Understanding these signals can help you take preventive action before a small problem becomes expensive.',
    },
    {
      id: 3,
      title: 'Tire Maintenance Tips for Safety',
      author: 'Mike Johnson',
      date: 'April 5, 2026',
      excerpt: 'Essential tips for maintaining your car\'s tires to ensure safety and longevity.',
      content: 'Proper tire maintenance is essential for vehicle safety and fuel efficiency. Check your tire pressure monthly and rotate your tires every 5,000 to 8,000 miles.',
    },
  ];

  return (
    <div className="container mx-auto py-12 px-4">
      <h1 className="text-4xl font-bold mb-8 text-center">Car Doctor Blog</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogPosts.map((post) => (
          <div key={post.id} className="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow">
            <div className="card-body">
              <h2 className="card-title text-lg">{post.title}</h2>
              <p className="text-sm text-gray-500">
                By {post.author} | {post.date}
              </p>
              <p className="text-gray-600">{post.excerpt}</p>
              <div className="card-actions justify-end mt-4">
                <button className="btn btn-primary btn-sm">Read More</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogPage;
