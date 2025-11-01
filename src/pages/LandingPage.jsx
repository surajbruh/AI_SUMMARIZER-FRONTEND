import React, { useState } from 'react'
import { Clipboard } from 'lucide-react'

const LandingPage = () => {

    const [selected, setSelected] = useState("original")
    const [text, setText] = useState("")

    const handleSummary = () => {

    }

    return (
        <div className=''>
            {/* For desktop */}
            <div className='px-2 py-3 hidden md:block w-full'>
                <div className='flex flex-col'>
                    <div className='m-auto relative flex justify-center gap-2'>
                        <textarea
                            value={text}
                            placeholder='Enter you text here...'
                            onChange={(e) => setText(e.target.value)}
                            className='outline-none resize-none relative text-[1rem] leading-[1.3rem] p-4 placeholder:italic bg-(--background-1) block lg:w-120 md:w-[45vw] w-full h-[60vh] '>
                        </textarea>
                        <textarea
                            placeholder='Summarized text will appear here...'
                            className='outline-none resize-none text-[1rem] leading-[1.3rem] p-4 placeholder:italic bg-(--background-1) block lg:w-120 md:w-[45vw] w-full h-[60vh] '>
                        </textarea>
                    </div>
                    <button
                        onClick={handleSummary}
                        className="uppercase font-medium bg-green-500 hover:bg-green-600 active:bg-green-700 text-white 
             transition-all duration-200 rounded-lg m-auto w-max px-8 py-2 my-2 shadow-md 
             hover:shadow-lg"
                    >
                        Summarize
                    </button>

                </div>
            </div>
            {/* For mobile */}
            <div className='md:hidden p-2'>
                <div className='flex mb-1'>
                    {
                        ["original", "summarize"].map((e, index) => (
                            <button
                                key={index}
                                onClick={() => setSelected(e)}
                                className={`uppercase font-semibold w-full  ${e === selected && "border-b-2 border-b-green-500 text-green-500 bg-(--btn-active) "}`}>{e}</button>
                        ))
                    }
                </div>
                <textarea
                    value={text}
                    placeholder='Enter or paste you text here...'
                    className='outline-none resize-none bg-(--background-1) text-[1rem] leading-[1.3rem] block w-full h-[75vh] p-4 placeholder:italic'
                    onChange={(e) => setText(e.target.value)}>
                </textarea>
                <button
                    onClick={handleSummary}
                    className='uppercase font-medium bg-green-500 hover:bg-green-600 active:bg-green-700 text-white 
                    transition-all duration-200 rounded-lg w-max px-4 py-2 my-2 shadow-md 
                    hover:shadow-lg'>summarize</button>
            </div >
        </div>
    )
}

export default LandingPage
