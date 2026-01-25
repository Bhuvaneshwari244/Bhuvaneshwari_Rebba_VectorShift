# VectorShift Frontend Technical Assessment

**Submitted by:** Bhuvaneshwari Rebba
**Repo:** [GitHub Link](https://github.com/Bhuvaneshwari244/Bhuvaneshwari_Rebba_VectorShift)

## 🚀 Project Overview

This project is a **Node-Based Pipeline Builder** developed as part of the VectorShift technical assessment. It allows users to create, connect, and manage different nodes (Inputs, LLMs, Outputs, Text) in a visual interface.

The application features a **React Frontend** (using React Flow) and a **FastAPI Backend**. The backend validates the pipeline structure, specifically checking if the created graph is a Directed Acyclic Graph (DAG).

---

## ✨ Key Features

### 1. Custom Node Architecture
- **Abstraction:** Implemented a `BaseNode` component to enforce a consistent design system across all nodes (`Input`, `LLM`, `Output`, `Text`).
- **Styling:** Custom CSS for a clean, professional UI with shadows, rounded corners, and clear typography.

### 2. Intelligent Text Node
- **Auto-Resizing:** The text node dynamically adjusts its height based on the content typed.
- **Variable Detection:** Supports Jinja-style variables. Typing `{{ variable_name }}` automatically creates a new input "handle" on the node.

### 3. Backend Integration & Validation
- **Pipeline Parsing:** The frontend sends the node/edge data to the Python backend (`/pipelines/parse`).
- **DAG Detection:** The backend analyzes the graph structure to calculate the number of nodes/edges and verifies if the graph is a Directed Acyclic Graph (DAG) (i.e., contains no infinite loops).

---

## 🛠️ Tech Stack

- **Frontend:** React.js, React Flow, JavaScript (ES6+)
- **Backend:** Python 3.12+, FastAPI, Uvicorn
- **Tools:** VS Code, Git

---

## ⚙️ Installation & Setup Guide

Follow these steps to run the application locally.

### Prerequisites
- Node.js & npm (or Yarn)
- Python 3.x

### 1. Backend Setup
Navigate to the backend folder and install dependencies:

```bash
cd backend
# Install required libraries
pip install fastapi uvicorn python-multipart

# Start the server
python -m uvicorn main:app --reload


 ## Output: The frontend will run on http://localhost:3000

🧪 How to Test
Drag & Drop: Drag nodes (Input, LLM, Text, etc.) from the sidebar onto the canvas.

Connect: Click and drag from one node's handle to another to create edges.

Variable Test: In a Text Node, type Hello {{ name }}. Notice a new handle appears on the left for "name".

Submit: Click the Submit button.

If the pipeline is valid, you will see an alert showing the number of nodes, edges, and Is DAG: true.

If you create a cycle (connect Node A -> Node B -> Node A), the alert will show Is DAG: false.


├── backend/
│   ├── main.py            # FastAPI application & DAG logic
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── nodes/
│   │   │   ├── BaseNode.js    # Shared component (Abstraction)
│   │   │   ├── textNode.js    # Logic for resizing & variables
│   │   │   └── ...            # Other node definitions
│   │   ├── submit.js          # API Integration button
│   │   ├── App.js             # Main layout & Provider wrapper
│   │   └── ...
│   └── package.json
└── README.md

### **After creating the file, run these commands to push it:**
```powershell
git add README.md
git commit -m "Added README documentation"
git push


Output:
https://www.linkedin.com/posts/bhuvaneshwari-rebba-650800280_reactjs-python-fastapi-activity-7421049571822252032-amd6?utm_source=share&utm_medium=member_desktop&rcm=ACoAAER2Y5wBFQn-3KxbyzrMce3aWEi7zP3K_os

