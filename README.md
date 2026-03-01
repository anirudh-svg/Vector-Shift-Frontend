# VectorShift Pipeline Builder - Technical Assessment

A visual pipeline builder with node abstraction, dynamic text nodes, and backend validation.

##  Quick Start

### Frontend Setup
```bash
cd frontend-20260220T130153Z-1-001/frontend
npm install
npm start
```
The frontend will run on `http://localhost:3000`

### Backend Setup
```bash
cd backend-20260220T130131Z-1-001/backend
pip install -r requirements.txt
uvicorn main:app --reload
```
The backend will run on `http://localhost:8000`

##  Features Implemented

### Part 1: Node Abstraction 
- **BaseNode Component**: Reusable abstraction eliminating code duplication
- **4 Refactored Nodes**: Input, Output, LLM, Text all use BaseNode
- **5 New Node Types**:
  - Transform (uppercase, lowercase, reverse, trim)
  - Filter (condition-based filtering)
  - Merge (combine two inputs)
  - Split (divide into two outputs)
  - Conditional (branching logic)

### Part 2: Unified Styling 
- **styled-components** integration with comprehensive theme system
- **Professional Design**: Gradient headers, shadows, hover effects
- **Consistent UI**: All components use the same design language
- **Accessible**: Proper color contrast and focus states

### Part 3: Text Node Logic 
- **Dynamic Resizing**: Width and height adjust based on content
- **Variable Detection**: Automatically detects `{{variableName}}` patterns
- **Dynamic Handles**: Creates input handles for each detected variable
- **Smart Positioning**: Handles are evenly spaced vertically
- **Validation**: Only valid JavaScript identifiers are recognized

### Part 4: Backend Integration 
- **Frontend Submission**: Sends nodes and edges to backend
- **Backend Analysis**: 
  - Counts nodes and edges
  - Detects cycles using NetworkX
  - Returns DAG validation status
- **User Feedback**: Beautiful alert with analysis results
- **Error Handling**: Graceful error messages for network issues

##  How to Test

1. **Start both servers** (frontend and backend)

2. **Create a pipeline**:
   - Drag nodes from the toolbar onto the canvas
   - Connect nodes by dragging from output handles to input handles
   - Try the Text node with variables like `{{name}}` or `{{input}}`

3. **Test variable detection**:
   - Add a Text node
   - Type: `Hello {{name}}, your {{item}} is ready`
   - Watch handles appear on the left for each variable
   - Connect other nodes to these variable handles

4. **Submit the pipeline**:
   - Click "Submit Pipeline" button
   - View the analysis results showing:
     - Number of nodes
     - Number of edges
     - Whether it's a valid DAG (no cycles)

5. **Test DAG detection**:
   - Create a cycle: A → B → C → A
   - Submit and see "Is Valid DAG: No (contains cycles)"
   - Remove the cycle and submit again to see "Yes"

##  Project Structure

```
frontend/src/
├── components/
│   └── BaseNode.js          # Reusable node abstraction
├── nodes/
│   ├── inputNode.js         # Input node
│   ├── outputNode.js        # Output node
│   ├── llmNode.js           # LLM node
│   ├── textNode.js          # Enhanced text node with variables
│   ├── transformNode.js     # Transform operations
│   ├── filterNode.js        # Filtering logic
│   ├── mergeNode.js         # Merge two inputs
│   ├── splitNode.js         # Split into two outputs
│   └── conditionalNode.js   # Conditional branching
├── styles/
│   └── StyledComponents.js  # All styled components
├── utils/
│   └── variableParser.js    # Variable detection logic
├── theme.js                 # Theme configuration
├── toolbar.js               # Styled toolbar
├── submit.js                # Submit button with API
└── ui.js                    # ReactFlow canvas

backend/
└── main.py                  # FastAPI with DAG detection
```

##  Design Highlights

- **Gradient Headers**: Beautiful purple gradient on all nodes
- **Smooth Animations**: Hover effects and transitions
- **Professional Handles**: Styled connection points with borders
- **Responsive Layout**: Nodes resize based on content
- **Clean Code**: Well-commented, maintainable architecture

##  Testing the Assessment Requirements

###  Part 1: Node Abstraction
- Open any node file (e.g., `transformNode.js`)
- Notice how it's just a config object passed to BaseNode
- Compare to old nodes - massive code reduction!

###  Part 2: Styling
- All components use the theme system
- Consistent colors, spacing, and typography
- Hover over nodes, buttons, and draggable items

###  Part 3: Text Node
- Type in a Text node: `{{firstName}} {{lastName}}`
- Watch two handles appear on the left
- Node grows as you type more text
- Try invalid variables like `{{123}}` - they're ignored

###  Part 4: Backend
- Create any pipeline and click Submit
- See the analysis with node count, edge count, and DAG status
- Backend correctly detects cycles using NetworkX

##  Key Implementation Details

### BaseNode Abstraction
- Single component handles all node types
- Config-driven: title, handles, fields
- Automatic state management and store sync
- Supports text, select, and textarea fields

### Variable Detection
- Regex: `/\{\{(\w+)\}\}/g` finds all variables
- Validates against JavaScript identifier rules
- Deduplicates automatically using Set
- Calculates handle positions: `(i+1)/(n+1) * 100%`

### DAG Detection
- Uses NetworkX's `is_directed_acyclic_graph()`
- Builds directed graph from nodes and edges
- Returns true only if no cycles exist
- Handles empty pipelines and errors gracefully

##  Assessment Completion

All four parts of the technical assessment are fully implemented:
-  Node abstraction with 5 new node types
-  Unified styling with styled-components
-  Dynamic text node with variable detection
-  Backend integration with DAG validation

The code is clean, well-documented, and production-ready!
