import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Loader2 } from "lucide-react";
import { createSummaryThunk, setLatestSummary } from "../app/features/summarizer/summarizerSlice";
import { successToast, errorToast } from "../utils/toastNotification";
import TextSkeleton from "../components/skeletons/TextSkeleton";
import SummaryList from "../components/SummaryList";

const LandingPage = () => {
    const { latestSummary, showSummaries, loading } = useSelector((state) => state.summarizer);
    const dispatch = useDispatch();

    const [selected, setSelected] = useState("original");
    const [text, setText] = useState("");

    const [length, setLength] = useState("short")
    const [showOption, setShowOption] = useState(false)

    const [summary, setSummary] = useState(latestSummary);

    const handleSummary = async () => {
        if (!text.trim()) return errorToast("Please enter some text first");

        setSelected("summarize")
        const payload = { text, length };
        const resultAction = await dispatch(createSummaryThunk(payload));

        if (createSummaryThunk.fulfilled.match(resultAction)) {
            successToast("Created summary successfully")
            return
        }

        if (createSummaryThunk.rejected.match(resultAction)) {
            const message = resultAction.payload?.message || resultAction.payload?.errors?.[0] || "Unable to create summary"
            dispatch(setLatestSummary(null))
            errorToast(message)
        }
    };

    useEffect(() => {
        setSummary(latestSummary);
    }, [latestSummary]);

    return (
        <div className="relative my-auto w-full">
            {showSummaries && <SummaryList />}
            {/* Desktop View */}
            <div className="px-2 py-3 hidden md:block w-full">
                <div className="flex flex-col mx-auto w-max">
                    <div className="m-auto relative flex justify-center gap-2">
                        {/* Original Text Area */}
                        <textarea
                            value={text}
                            placeholder="Enter your text here..."
                            onChange={(e) => setText(e.target.value)}
                            className="outline-none resize-none text-[1rem] leading-[1.3rem] p-4 placeholder:italic 
                         bg-(--background-1) block lg:w-120 md:w-[45vw] w-full h-[60vh] rounded-lg shadow-inner"
                        />

                        {/* Summarized Output */}
                        <div
                            className="outline-none resize-none text-[1rem] leading-[1.3rem] p-4 placeholder:italic 
                         bg-(--background-1) block lg:w-120 md:w-[45vw] w-full h-[60vh] rounded-lg shadow-inner overflow-y-auto"
                        >
                            {!summary && !loading?.isSummarizing && (
                                <span className="italic text-gray-400">
                                    Summarized text will appear here...
                                </span>
                            )}

                            {loading?.isSummarizing ? (
                                <TextSkeleton />
                            ) : (
                                <p>{summary?.summarizedText}</p>
                            )}
                        </div>
                    </div>
                    <div className="p-2 flex items-center gap-2">
                        {/* Length option */}
                        <button
                            onClick={() => setShowOption(true)}
                            className="border border-gray-400 relative uppercase font-medium transition-all duration-200 py-1 px-2 w-max shadow-md 
                     hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed">
                            length:
                            <span
                                className="text-green-500 hover:text-green-600
                             active:text-green-700 py-1 px-3">
                                {length}
                            </span>
                            {
                                showOption &&
                                <div className="absolute top-0 right-0 w-full shadow-md">
                                    <ul className="uppercase font-medium flex flex-col items-center bg-white">
                                        {
                                            ["short", "medium", "long"].map((length, index) => {
                                                return (
                                                    <span
                                                        onClick={(e) => {
                                                            e.stopPropagation()
                                                            setLength(length)
                                                            setShowOption(false)
                                                        }}
                                                        className="w-full bg-gray-100 hover:bg-gray-200 active:bg-gray-300 py-1 px-3"
                                                        key={index}>{length}</span>
                                                )
                                            })
                                        }
                                    </ul>
                                </div>
                            }
                        </button>
                        {/* Summarize Button */}
                        <button
                            disabled={loading?.isSummarizing}
                            onClick={handleSummary}
                            className="uppercase font-medium bg-green-500 hover:bg-green-600 active:bg-green-700 text-white 
                     transition-all duration-200 w-max px-4 py-2 shadow-md 
                     hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {loading?.isSummarizing ? (
                                <Loader2 className="mx-auto animate-spin font-medium" />
                            ) : (
                                <span>summarize</span>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile View */}
            <div className="md:hidden p-2">
                {/* options */}
                <div className="p-2 flex justify-between items-center">
                    <button
                        onClick={() => setShowOption(true)}
                        className="border border-gray-400 relative uppercase font-medium transition-all duration-200 py-1 px-2 w-max shadow-md 
                     hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed">
                        length:
                        <span
                            className="text-green-500 hover:text-green-600
                             active:text-green-700 py-1 px-3">
                            {length}
                        </span>
                        {
                            showOption &&
                            <div className="absolute top-0 right-0 w-full shadow-md">
                                <ul className="uppercase font-medium flex flex-col items-center bg-white">
                                    {
                                        ["short", "medium", "long"].map((length, index) => {
                                            return (
                                                <span
                                                    onClick={(e) => {
                                                        e.stopPropagation()
                                                        setLength(length)
                                                        setShowOption(false)
                                                    }}
                                                    className="w-full bg-gray-100 hover:bg-gray-200 active:bg-gray-300 py-1 px-3"
                                                    key={index}>{length}</span>
                                            )
                                        })
                                    }
                                </ul>
                            </div>
                        }
                    </button>
                    <button
                        disabled={loading?.isSummarizing}
                        onClick={handleSummary}
                        className="uppercase font-medium bg-green-500 hover:bg-green-600 active:bg-green-700 text-white 
                     transition-all duration-200 w-max px-4 py-2 shadow-md 
                     hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed">
                        {loading?.isSummarizing ? (
                            <Loader2 className="mx-auto animate-spin font-medium" />
                        ) : (
                            <span>summarize</span>
                        )}
                    </button>
                </div>
                <div className="flex mb-1">
                    {["original", "summarize"].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setSelected(tab)}
                            className={`uppercase font-semibold w-full py-2 transition-colors 
                                ${tab === selected
                                    ? "border-b-2 border-b-green-500 text-green-500"
                                    : "text-gray-500"
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
                {selected === "original" ? (
                    <textarea
                        value={text}
                        placeholder="Enter or paste your text here..."
                        onChange={(e) => setText(e.target.value)}
                        className="outline-none resize-none bg-(--background-1) text-[1rem] leading-[1.3rem] 
                       block w-full h-[70vh] p-4 placeholder:italic rounded-lg shadow-inner"
                    />
                ) : (
                    <div
                        className="outline-none resize-none bg-(--background-1) text-[1rem] leading-[1.3rem] 
                       block w-full h-[70vh] p-4 placeholder:italic rounded-lg shadow-inner overflow-y-auto"
                    >
                        {!summary && !loading?.isSummarizing && (
                            <span className="italic text-gray-400">
                                Summarized text will appear here...
                            </span>
                        )}
                        {loading?.isSummarizing ? (
                            <TextSkeleton />
                        ) : (
                            <p>{summary?.summarizedText}</p>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default LandingPage;
