# 🚀 VectorShift – Node-Based Pipeline Builder

![React](https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![React Flow](https://img.shields.io/badge/React%20Flow-Node%20Editor-FF0072?style=for-the-badge)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Python](https://img.shields.io/badge/Python-Backend-3776AB?style=for-the-badge&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-API-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![Uvicorn](https://img.shields.io/badge/Uvicorn-ASGI%20Server-4051B5?style=for-the-badge)

**Key Skills:** Full-Stack Development | React.js | React Flow | Custom Node Components | JavaScript ES6+ | Python | FastAPI | REST API Integration | Graph Data Structures | Directed Acyclic Graphs (DAG) | Dynamic UI | Backend Validation

---

## 📌 Project Overview

The **VectorShift Node-Based Pipeline Builder** is a full-stack application developed as part of the VectorShift Frontend Technical Assessment.

The application provides a visual interface where users can create, connect, and manage different types of nodes to build a workflow pipeline.

Users can drag nodes onto a canvas, connect them through input and output handles, and create a visual representation of a processing workflow.

The project combines:

- **React.js and React Flow** for the interactive frontend.
- **Custom React components** for reusable node architecture.
- **Python and FastAPI** for backend processing.
- **Graph validation** to determine whether the pipeline forms a Directed Acyclic Graph (DAG).

The backend receives the pipeline's nodes and edges, calculates the graph structure, and checks whether the graph contains cycles.

## 🎯 Project Objectives

- Build an interactive node-based pipeline editor.
- Create reusable and customizable React components.
- Implement drag-and-drop functionality.
- Allow users to connect nodes visually.
- Dynamically generate input handles from text variables.
- Integrate the React frontend with a Python backend.
- Process pipeline information through a REST API.
- Validate graph structures using DAG detection.
- Display pipeline statistics and validation results.

## ✨ Key Features

### 1. Visual Node-Based Pipeline Editor

The application provides a canvas where users can create and organize workflow nodes.

**Features:**
- Drag and drop nodes onto the canvas.
- Connect nodes using handles.
- Create relationships between different nodes.
- Visually organize a workflow.
- Submit the pipeline for backend validation.

### 2. Custom Node Architecture

The project implements a reusable `BaseNode` component to maintain a consistent design across different node types.

**Node types documented in the project:**

| Node | Purpose |
|---|---|
| Input Node | Represents an input source in the pipeline |
| LLM Node | Represents a language model processing component |
| Output Node | Represents the output of a pipeline |
| Text Node | Handles text content and dynamically detected variables |

**Benefits of reusable components:**
- Consistent UI design.
- Reduced code duplication.
- Easier maintenance.
- Better component organization.
- Improved scalability.

### 3. Intelligent Text Node

The Text Node supports dynamic content and variable detection.

**Main capabilities:**

- Automatically adjusts its height based on the entered text.
- Detects Jinja-style variables.
- Generates input handles for detected variables.
- Supports dynamic pipeline connections.

For example, entering:

```text
Hello {{ name }}
```

automatically detects the variable `name` and creates a corresponding input handle.

This allows the text node to receive dynamic values from connected nodes.

### 4. Backend Integration

The React frontend communicates with the FastAPI backend through an API endpoint.

**API endpoint:**

```text
POST /pipelines/parse
```

The frontend sends node and edge information to the backend for processing.

The backend analyzes the pipeline and returns information such as:

- Number of nodes.
- Number of edges.
- Whether the graph is a valid DAG.

### 5. DAG Validation

The backend validates whether the pipeline forms a Directed Acyclic Graph.

A Directed Acyclic Graph is a directed graph that does not contain any directed cycles.

**Example of a valid DAG:**

```text
Input Node
    |
    v
Text Node
    |
    v
LLM Node
    |
    v
Output Node
```

**Example of a cyclic graph:**

```text
Node A ----> Node B
   ^            |
   |            |
   +------------+
```

The second graph contains a cycle, so it is not a DAG.

**Validation results:**

| Condition | Result |
|---|---|
| No directed cycles | `Is DAG: true` |
| Directed cycle exists | `Is DAG: false` |

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Building the frontend application |
| React Flow | Creating interactive node-based graphs |
| JavaScript ES6+ | Frontend logic and interactions |
| CSS | Styling and layout |
| Python 3.12+ | Backend programming |
| FastAPI | Building the backend API |
| Uvicorn | Running the FastAPI application |
| REST API | Frontend-backend communication |
| Git & GitHub | Version control and source code hosting |
| VS Code | Development environment |

## 🧠 Technical Concepts Explained

### 1. React.js

React is a JavaScript library used to build component-based user interfaces.

**Important concepts:**
- Components
- Props
- State
- Hooks
- Event handling
- Conditional rendering
- Component reusability

**Example:**

```jsx
function Welcome() {
    return (
        <div>
            <h1>Welcome to VectorShift</h1>
            <p>Node-Based Pipeline Builder</p>
        </div>
    );
}

export default Welcome;
```

### 2. React Flow

React Flow is a React library for building node-based applications and interactive graph editors.

**Core concepts:**
- Nodes
- Edges
- Handles
- Connections
- Viewport
- Interactive canvas

**Example:**

```jsx
import { ReactFlow } from "@xyflow/react";

function PipelineEditor() {
    return (
        <div style={{ width: "100%", height: "500px" }}>
            <ReactFlow
                nodes={[]}
                edges={[]}
                fitView
            />
        </div>
    );
}
```

This example illustrates a basic React Flow canvas. The actual project contains its own node and connection implementation.

### 3. Component Reusability

Reusable components help maintain a consistent structure across an application.

The project uses a `BaseNode` abstraction to share common UI and layout behavior across different node types.

**Benefits:**
- Less repetitive code.
- Easier updates.
- Consistent styling.
- Better maintainability.

### 4. Dynamic Variables

The Text Node recognizes variables written using Jinja-style syntax.

**Example:**

```text
Hello {{ name }}
Welcome to {{ platform }}
```

The detected variables are:

- `name`
- `platform`

These variables can be represented as dynamic input handles on the node.

### 5. FastAPI

FastAPI is a Python framework used to build APIs.

It supports request handling, validation, and asynchronous application development.

**Example:**

```python
from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def home():
    return {"message": "VectorShift Backend Running"}
```

### 6. REST API Integration

The frontend and backend communicate through HTTP requests.

The pipeline frontend submits node and edge data to the backend using the `/pipelines/parse` endpoint.

**Example request pattern:**

```javascript
const response = await fetch(
    "http://localhost:8000/pipelines/parse",
    {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            nodes: nodes,
            edges: edges
        })
    }
);

const result = await response.json();

console.log(result);
```

This illustrates the general request structure for sending pipeline data.

### 7. Graph Theory – Directed Acyclic Graph

A graph consists of:

- **Nodes:** Individual elements in a graph.
- **Edges:** Connections between nodes.
- **Directed edges:** Connections that have a specific direction.
- **Cycles:** Paths that eventually return to their starting node.

A DAG is a directed graph without cycles.

**Common DAG validation approaches:**

| Algorithm | Description |
|---|---|
| DFS (Depth-First Search) | Detects cycles by traversing graph paths |
| BFS-based Topological Sorting | Uses node in-degrees to identify whether all nodes can be processed |
| Kahn's Algorithm | Performs topological sorting using a queue |

The project validates the pipeline's DAG property. These algorithms are common approaches to DAG validation; this README does not assume which exact algorithm the implementation uses.

## 🔄 Application Workflow

```text
        User Interface
              |
              v
       Create Pipeline
              |
              v
        Add Nodes
              |
              v
      Connect Node Handles
              |
              v
       Submit Pipeline
              |
              v
       React Frontend
              |
              v
       FastAPI Backend
              |
              v
       Parse Nodes & Edges
              |
              v
         DAG Validation
              |
              v
       Return API Response
              |
              v
       Display Results
```

## 📂 Repository Structure

The repository contains the following top-level structure:

```text
Bhuvaneshwari_Rebba_VectorShift/
│
├── backend/
│
├── frontend/
│
├── .gitignore
│
├── README.md
│
└── VectorShift - Frontend Technical Assessment Instructions.pdf
```

The backend and frontend are maintained separately to organize the application into distinct layers.

### Backend

The existing README documents:

```text
backend/
├── main.py
└── requirements.txt
```

- `main.py` – FastAPI application and pipeline parsing/DAG validation logic.
- `requirements.txt` – Backend dependency list.

### Frontend

The existing README documents the following important files:

```text
frontend/
├── src/
│   ├── nodes/
│   │   ├── BaseNode.js
│   │   ├── textNode.js
│   │   └── Other node components
│   │
│   ├── submit.js
│   ├── App.js
│   └── ...
│
└── package.json
```

- `BaseNode.js` – Shared node component abstraction.
- `textNode.js` – Text node resizing and variable detection.
- `submit.js` – Pipeline submission and API integration.
- `App.js` – Main application layout and provider wrapper.
- `package.json` – Frontend project dependencies and scripts.

## ⚙️ Installation and Setup

### Prerequisites

Install the following before running the application:

- Python 3.12 or a compatible Python 3.x version.
- Node.js and npm.
- Git.
- Visual Studio Code or another code editor.

### Step 1: Clone the Repository

```bash
git clone https://github.com/Bhuvaneshwari244/Bhuvaneshwari_Rebba_VectorShift.git
```

### Step 2: Navigate to the Project

```bash
cd Bhuvaneshwari_Rebba_VectorShift
```

### Step 3: Start the Backend

Open a terminal:

```bash
cd backend
```

Install the dependencies:

```bash
pip install -r requirements.txt
```

If installing the documented dependencies manually:

```bash
pip install fastapi uvicorn python-multipart
```

Start the FastAPI server:

```bash
python -m uvicorn main:app --reload
```

The backend should be available at:

```text
http://localhost:8000
```

FastAPI interactive API documentation is generally available at:

```text
http://localhost:8000/docs
```

### Step 4: Start the Frontend

Open another terminal:

```bash
cd frontend
```

Install frontend dependencies:

```bash
npm install
```

Start the frontend using the development script configured in `package.json`:

```bash
npm start
```

The existing project documentation identifies the frontend address as:

```text
http://localhost:3000
```

If the configured development script uses a different port or command, follow the `package.json` configuration.

## 🧪 How to Test the Application

### Test 1: Drag and Drop

- Open the frontend application.
- Locate the available node types.
- Drag Input, LLM, Text, or Output nodes onto the canvas.

### Test 2: Connect Nodes

- Select a node's connection handle.
- Drag it toward another node's handle.
- Create connections between pipeline components.

### Test 3: Test Dynamic Variables

Enter the following into a Text Node:

```text
Hello {{ name }}
```

Verify that a new input handle appears for the `name` variable.

### Test 4: Submit a Valid Pipeline

- Create a pipeline without cycles.
- Connect the nodes.
- Click the Submit button.
- Check the response containing node count, edge count, and DAG validation status.

Expected validation:

```text
Is DAG: true
```

### Test 5: Submit a Cyclic Pipeline

Create a cycle by connecting Node A to Node B and Node B back to Node A.

Submit the pipeline.

Expected validation:

```text
Is DAG: false
```

## 📊 Project Highlights

| Area | Implementation |
|---|---|
| Frontend | React.js |
| Visual editor | React Flow |
| Node architecture | Reusable BaseNode |
| Dynamic content | Jinja-style variable detection |
| Backend | FastAPI |
| API endpoint | `/pipelines/parse` |
| Graph validation | DAG validation |
| Server | Uvicorn |

## 📚 Learning Outcomes

Through this technical assessment, I gained practical experience in:

- Building interactive applications using React.
- Creating node-based interfaces using React Flow.
- Designing reusable components.
- Managing dynamic UI behavior.
- Implementing variable detection in text inputs.
- Connecting frontend applications with backend APIs.
- Developing backend services using FastAPI.
- Understanding graph data structures.
- Understanding Directed Acyclic Graphs and cycle detection.
- Testing full-stack application workflows.
- Organizing frontend and backend code separately.

## 🌟 Conclusion

The VectorShift technical assessment provided an opportunity to work on a practical full-stack application that combines frontend development, backend integration, and graph-based validation.

Building the Node-Based Pipeline Builder strengthened my understanding of React component architecture, interactive graph interfaces, REST API communication, and DAG validation.

This project helped me explore how visual workflow builders can be designed to represent and validate connected processing components.

## 👩‍💻 Author

**Bhuvaneshwari Rebba**

Full-Stack Development | React.js | Python | FastAPI | AI & Data Science

- **GitHub:** [Bhuvaneshwari244](https://github.com/Bhuvaneshwari244)
- **Project Repository:** [Bhuvaneshwari Rebba – VectorShift](https://github.com/Bhuvaneshwari244/Bhuvaneshwari_Rebba_VectorShift)

---

⭐ If you find this project interesting, feel free to explore the repository.

**Thank you to VectorShift for the opportunity to work on this technical assessment and demonstrate my frontend and full-stack development skills!**
