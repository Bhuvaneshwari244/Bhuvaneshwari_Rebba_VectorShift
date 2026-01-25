// frontend/src/nodes/BaseNode.js
import { Handle } from 'reactflow';

export const BaseNode = ({ id, data, title, children, handles = [] }) => {
  return (
    <div style={{ 
      background: '#fff', 
      border: '1px solid #b1b1b7', 
      borderRadius: '8px', 
      minWidth: '200px',
      height: 'auto',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      display: 'flex',
      flexDirection: 'column',
    }}>
      <div style={{
        padding: '8px 12px',
        borderBottom: '1px solid #eee',
        fontWeight: 'bold',
        background: '#fcfcfc',
        borderTopLeftRadius: '8px',
        borderTopRightRadius: '8px',
        color: '#555',
        fontSize: '14px'
      }}>
        {title}
      </div>
      
      <div style={{ padding: '12px' }}>
        {children}
      </div>

      {/* Render Handles Dynamically */}
      {handles.map((handle, index) => (
        <Handle
          key={`${id}-${index}`}
          type={handle.type}
          position={handle.position}
          id={`${id}-${handle.id}`}
          style={handle.style || {}}
        />
      ))}
    </div>
  );
};