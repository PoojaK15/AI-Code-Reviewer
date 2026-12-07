import { useState, useEffect } from 'react'
import "prismjs/themes/prism-tomorrow.css"
import EditorModule from "react-simple-code-editor"

const Editor = EditorModule?.default?.default ?? EditorModule?.default ?? EditorModule
import prism from "prismjs"
import Markdown from "react-markdown"
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";
import axios from 'axios'
import './App.css'

function App() {
  const [ code, setCode ] = useState(` function sum() {
  return 1 + 1
}`)

  const [ review, setReview ] = useState(``)
  const [ error, setError ] = useState(``)
  const [ isLoading, setIsLoading ] = useState(false)

  useEffect(() => {
    prism.highlightAll()
  }, [])

  async function reviewCode() {
    setError('')
    setIsLoading(true)

    try {
      const response = await axios.post('http://localhost:3000/ai/get-review', { code })
      setReview(response.data.review)
    } catch (requestError) {
      setReview('')
      setError(requestError.response?.data?.error || 'Unable to reach the code review service')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      <main>
        <div className="left">
          <div className="code">
            <Editor
              value={code}
              onValueChange={code => setCode(code)}
              highlight={code => prism.highlight(code, prism.languages.javascript, "javascript")}
              padding={10}
              style={{
                fontFamily: '"Fira code", "Fira Mono", monospace',
                fontSize: 16,
                border: "1px solid #ddd",
                borderRadius: "5px",
                height: "100%",
                width: "100%"
              }}
            />
          </div>
          <button
            type="button"
            onClick={reviewCode}
            className="review"
            disabled={isLoading || !code.trim()}
          >
            {isLoading ? 'Reviewing...' : 'Review'}
          </button>
        </div>
        <div className="right">
          {error && <p role="alert">{error}</p>}
          <Markdown

            rehypePlugins={[ rehypeHighlight ]}

          >{review}</Markdown>
        </div>
      </main>
    </>
  )
}



export default App