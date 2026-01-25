// frontend/src/nodes/textNode.js
import { useState, useEffect, useRef } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [handles, setHandles] = useState([]);
  const textareaRef = useRef(null);

  // Auto-resize logic
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [currText]);

  // Variable parsing logic {{ variable }}
  useEffect(() => {
    const variableRegex = /\{\{(.*?)\}\}/g;
    const matches = [...currText.matchAll(variableRegex)];
    
    const newHandles = matches.map((match, index) => ({
      type: 'target',
      position: Position.Left,
      id: match[1].trim(),
      style: { top: `${(index + 1) * 30 + 40}px` } 
    }));

    // Add default output handle
    newHandles.push({ type: 'source', position: Position.Right, id: 'output' });
    setHandles(newHandles);
  }, [currText]);

  const handleTextChange = (e) => setCurrText(e.target.value);

  return (
    <BaseNode id={id} data={data} title="Text" handles={handles}>
      <label style={{ display: 'block', fontSize: '12px', color: '#666', marginBottom: '4px' }}>
        Text:
      </label>
      <textarea 
        ref={textareaRef}
        value={currText} 
        onChange={handleTextChange} 
        style={{ 
          width: '100%', 
          minHeight: '40px', 
          padding: '8px', 
          border: '1px solid #ccc', 
          borderRadius: '4px',
          resize: 'none',
          overflow: 'hidden',
          fontFamily: 'inherit',
          fontSize: '13px'
        }}
      />
    </BaseNode>
  );
};