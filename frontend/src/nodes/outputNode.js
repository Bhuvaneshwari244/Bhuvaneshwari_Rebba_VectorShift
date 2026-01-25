// frontend/src/nodes/outputNode.js
import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data.outputType || 'Text');

  const handles = [
    { type: 'target', position: Position.Left, id: 'value' }
  ];

  return (
    <BaseNode id={id} data={data} title="Output" handles={handles}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <label style={{ fontSize: '12px', color: '#666' }}>Name:</label>
        <input 
          type="text" 
          value={currName} 
          onChange={(e) => setCurrName(e.target.value)} 
          style={{ padding: '6px', border: '1px solid #ccc', borderRadius: '4px' }}
        />
        
        <label style={{ fontSize: '12px', color: '#666' }}>Type:</label>
        <select 
          value={outputType} 
          onChange={(e) => setOutputType(e.target.value)}
          style={{ padding: '6px', border: '1px solid #ccc', borderRadius: '4px' }}
        >
          <option value="Text">Text</option>
          <option value="Image">Image</option>
        </select>
      </div>
    </BaseNode>
  );
};