const TextSkeleton = () => {
    return (
        <div className="space-y-3 animate-pulse">
            <div className="h-4 bg-gray-400 dark:bg-gray-600 rounded w-3/4"></div>
            <div className="h-4 bg-gray-400 dark:bg-gray-600 rounded w-1/2"></div>
            <div className="h-4 bg-gray-400 dark:bg-gray-600 rounded w-full"></div>
            <div className="h-4 bg-gray-400 dark:bg-gray-600 rounded w-5/6"></div>
        </div>
    )
}

export default TextSkeleton
