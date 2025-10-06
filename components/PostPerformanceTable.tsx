
import React from 'react';
import type { Post } from '../types';

interface PostPerformanceTableProps {
    posts: Post[];
}

const PlatformIcon: React.FC<{ platform: Post['platform'] }> = ({ platform }) => {
    const baseClasses = "w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold";
    const platformStyles = {
        Twitter: { bg: 'bg-sky-500', letter: 'T' },
        LinkedIn: { bg: 'bg-blue-700', letter: 'in' },
        Instagram: { bg: 'bg-pink-500', letter: 'I' },
        Facebook: { bg: 'bg-blue-600', letter: 'f' },
    };
    const { bg, letter } = platformStyles[platform];
    return <div className={`${baseClasses} ${bg}`}>{letter}</div>;
};

const PostPerformanceTable: React.FC<PostPerformanceTableProps> = ({ posts }) => {
    return (
        <div className="overflow-x-auto">
            <table className="w-full text-left">
                <thead className="border-b border-slate-700 text-sm text-slate-400">
                    <tr>
                        <th className="p-4">Post</th>
                        <th className="p-4 text-right">Likes</th>
                        <th className="p-4 text-right">Comments</th>
                        <th className="p-4 text-right">Shares</th>
                        <th className="p-4 text-right">Reach</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-700">
                    {posts.map(post => (
                        <tr key={post.id} className="hover:bg-slate-700/50">
                            <td className="p-4 max-w-sm xl:max-w-md">
                                <div className="flex items-center gap-4">
                                    <PlatformIcon platform={post.platform} />
                                    <p className="truncate text-white">{post.content}</p>
                                </div>
                            </td>
                            <td className="p-4 text-right font-medium text-white">{post.likes.toLocaleString()}</td>
                            <td className="p-4 text-right font-medium text-white">{post.comments.toLocaleString()}</td>
                            <td className="p-4 text-right font-medium text-white">{post.shares.toLocaleString()}</td>
                            <td className="p-4 text-right font-medium text-white">{post.reach.toLocaleString()}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default PostPerformanceTable;
