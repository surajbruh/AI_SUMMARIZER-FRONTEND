import { EllipsisVertical } from "lucide-react"

const Summary = ({ text, summary }) => {
    return (
        <div className="shadow-lg bg-(--bg-note) border border-(--bg-note) ">
            <div className="bg-green-500 flex p-2">
                <button className="ml-auto relative">
                    <EllipsisVertical />
                </button>
            </div>
            <div className="p-3 flex flex-col space-y-3 md:space-y-5">
                <section className="text-[1rem] leading-[1.3rem] line-clamp-5">
                    <h1 className="font-medium uppercase">original text:</h1>
                    <p>{text}</p>
                </section>
                <section className="text-[1rem] leading-[1.3rem] line-clamp-3">
                    <h1 className="font-medium uppercase">summarized text:</h1>
                    <p>{summary}</p>
                </section>
                <span className="italic font-medium ml-auto text-sm">createdAt 25-10-2050</span>
            </div>
        </div>
    )
}

export default Summary
