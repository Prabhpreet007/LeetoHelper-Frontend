import React, { useRef } from 'react';
import MonacoEditor from '@monaco-editor/react';
import './Editor.css';

const Editor = ({ 
  code, 
  language, 
  onChange, 
  onCursorMove,
  onLanguageChange,
  onRun,
  onSubmit 
}) => {
  const editorRef = useRef(null);

  const handleEditorDidMount = (editor) => {
    editorRef.current = editor;
    
    editor.onDidChangeCursorPosition(() => {
      const position = editor.getPosition();
      onCursorMove({
        lineNumber: position.lineNumber,
        column: position.column
      });
    });
  };

  return (
    <div className="editor-container">
      <div className="editor-toolbar">
        <select 
          value={language} 
          onChange={(e) => onLanguageChange(e.target.value)}
          className="language-select"
        >
          <option value="python">Python</option>
          <option value="cpp">C++</option>
          <option value="java">Java</option>
        </select>
        
        <div className="action-buttons">
          <button onClick={onRun} className="run-btn">
            Run
          </button>
          <button onClick={onSubmit} className="submit-btn">
            Submit
          </button>
        </div>
      </div>

      <MonacoEditor
        height="calc(100vh - 200px)"
        language={language === 'cpp' ? 'cpp' : language === 'java' ? 'java' : 'python'}
        value={code}
        onChange={onChange}
        onMount={handleEditorDidMount}
        theme="vs-dark"
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          automaticLayout: true,
          scrollBeyondLastLine: false,
          wordWrap: 'on'
        }}
      />
    </div>
  );
};

export default Editor;