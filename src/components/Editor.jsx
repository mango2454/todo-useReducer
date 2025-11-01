import "./Editor.css"
import { useState, useRef } from "react"

const Editor = ({onCreate}) => {

    const [content, setContent] = useState("");
    const contentRef = useRef();

    const enterKeyDown = (e) => {
        if(e.keyCode === 13) {
            onsubmit();
        }
    }

    const onChangeContent = (e) => {
        setContent(e.target.value);
    }

    const onSubmit = () => {
        if(content === "") {
            alert("내용을 입력해주세요")
            contentRef.current.focus();
            return;
        }
        onCreate(content);
        setContent("");
    }


    return(
        <div className="Editor">
            <input onKeyDown={enterKeyDown} rel={contentRef} value={content} onChange={onChangeContent} type="text" placeholder="새로운 투드..."/>
            <button onClick={onSubmit}>추가</button>
        </div>
    )
}

export default Editor;