const SummarySkeleton = () => {
    return (
        <div className="shadow-lg bg-(--bg-note) border border-(--bg-note) animate-pulse">
            {/* Header */}
            <div className="bg-green-500 flex p-2">
                <div className="ml-auto w-5 h-5 bg-white/50 rounded"></div>
            </div>

            {/* Body */}
            <div className="p-3 flex flex-col space-y-3 md:space-y-5">
                {/* Original Text Section */}
                <section className="space-y-2">
                    <div className="h-4 bg-gray-300 rounded w-1/3"></div>
                    <div className="h-3 bg-gray-300 rounded w-full"></div>
                    <div className="h-3 bg-gray-300 rounded w-11/12"></div>
                    <div className="h-3 bg-gray-300 rounded w-10/12"></div>
                    <div className="h-3 bg-gray-300 rounded w-9/12"></div>
                </section>

                {/* Summarized Text Section */}
                <section className="space-y-2">
                    <div className="h-4 bg-gray-300 rounded w-1/3"></div>
                    <div className="h-3 bg-gray-300 rounded w-full"></div>
                    <div className="h-3 bg-gray-300 rounded w-10/12"></div>
                    <div className="h-3 bg-gray-300 rounded w-8/12"></div>
                </section>

                {/* Footer */}
                <div className="h-3 bg-gray-300 rounded w-1/4 ml-auto"></div>
            </div>
        </div>
    )
}

export default SummarySkeleton
