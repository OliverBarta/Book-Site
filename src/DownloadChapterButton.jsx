import { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';

function DownloadChapterButton({ bookId, chapterNum }) {

    const [RightMessage, setRightMessage] = useState("");

    // hides message after 5 seconds
    useEffect(() => {
        if (RightMessage != "") {
            const timer = setTimeout(() => setRightMessage(""), 5000);
            return () => clearTimeout(timer);
        }
    }, [RightMessage]);

    const handleDownload = async () => {
        setRightMessage("Download requested")

        const { data, error } = await supabase
            .from('chapters')
            .select('title, content')
            .eq('book_id', bookId)
            .eq('chapter_number', chapterNum)
            .maybeSingle();
        
        if (error) {
            console.log("Error fetching the chapter:", error.message)
            setRightMessage("Error fetching the chapter")
            return
        }
        console.log(data.title)
        console.log(data.content)

        const contentString = data.content.join("\n\n");

        const blob = new Blob([contentString], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.href = url;
        a.download = `${data.title}_${chapterNum}.txt`;
        a.click();
        URL.revokeObjectURL(url);

        setRightMessage("Download started")
    };

    return (
        <div style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
        }}>
            <div className='fontMenuContainer'>
                <button className='fontMenuTrigger' aria-label='Download chapter'
                    onClick={() => handleDownload()}
                >
                    <div style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: "100%",
                        height: "100%"
                    }}>
                        <svg
                            width='18'
                            height='18'
                            viewBox='0 0 24 24'
                            fill='none'
                            stroke='currentColor'
                            strokeWidth='2'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            aria-hidden='true'
                        >
                            <path d='M12 4v11' />
                            <path d='M7 10l5 5 5-5' />
                            <path d='M5 20h14' />
                        </svg>
                    </div>
                </button>
            </div>
            <div style={{ paddingLeft: "15px"}}>{RightMessage}</div>
        </div>
    )
}

export default DownloadChapterButton;