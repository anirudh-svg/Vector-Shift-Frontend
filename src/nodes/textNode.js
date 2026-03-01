// textNode.js
// Enhanced text node with variable detection and dynamic sizing

import { useState, useEffect, useRef } from 'react';
import { Handle, Position } from 'reactflow';
import { useStore } from '../store';
import { parseVariables, calculateHandlePosition } from '../utils/variableParser';
import {
  StyledNodeContainer,
  NodeHeader,
  NodeBody,
  FieldContainer,
  FieldLabel,
  StyledTextarea,
} from '../styles/StyledComponents';

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState([]);
  const [dimensions, setDimensions] = useState({ width: 250, height: 180 });
  const textareaRef = useRef(null);
  const updateNodeField = useStore(state => state.updateNodeField);

  // Parse variables whenever text changes
  useEffect(() => {
    const detectedVariables = parseVariables(text);
    setVariables(detectedVariables);
  }, [text]);

  // Calculate dynamic dimensions based on text content
  useEffect(() => {
    if (textareaRef.current) {
      const textarea = textareaRef.current;
      
      // Calculate width based on content
      const lines = text.split('\n');
      const maxLineLength = Math.max(...lines.map(line => line.length), 10);
      const calculatedWidth = Math.max(250, Math.min(maxLineLength * 8 + 60, 500));
      
      // Calculate height based on number of lines
      const lineCount = Math.max(lines.length, 3);
      const calculatedHeight = Math.max(180, Math.min(lineCount * 24 + 120, 400));
      
      setDimensions({
        width: calculatedWidth,
        height: calculatedHeight
      });
    }
  }, [text]);

  // Handle text changes
  const handleTextChange = (e) => {
    const newText = e.target.value;
    setText(newText);
    updateNodeField(id, 'text', newText);
  };

  return (
    <StyledNodeContainer
      minWidth={250}
      minHeight={180}
      width={dimensions.width}
      height={dimensions.height}
    >
      {/* Dynamic input handles for each detected variable */}
      {variables.map((variable, index) => (
        <Handle
          key={`var-${variable}`}
          type="target"
          position={Position.Left}
          id={`${id}-var-${variable}`}
          style={{
            top: `${calculateHandlePosition(index, variables.length)}%`,
            background: '#0066cc',
            width: '12px',
            height: '12px',
            border: '2px solid white',
          }}
          title={`Variable: ${variable}`}
        />
      ))}

      {/* Node header */}
      <NodeHeader>Text</NodeHeader>

      {/* Node body with textarea */}
      <NodeBody>
        <FieldContainer>
          <FieldLabel>
            Text:
            {variables.length > 0 && (
              <span style={{ 
                marginLeft: '8px', 
                fontSize: '11px', 
                color: '#0066cc',
                fontWeight: 'normal'
              }}>
                ({variables.length} variable{variables.length !== 1 ? 's' : ''}: {variables.join(', ')})
              </span>
            )}
          </FieldLabel>
          <StyledTextarea
            ref={textareaRef}
            value={text}
            onChange={handleTextChange}
            placeholder="Enter text with {{variables}}"
            rows={Math.max(3, text.split('\n').length)}
          />
        </FieldContainer>
      </NodeBody>

      {/* Output handle */}
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
        style={{
          top: '50%',
          background: '#0066cc',
          width: '12px',
          height: '12px',
          border: '2px solid white',
        }}
      />
    </StyledNodeContainer>
  );
};
