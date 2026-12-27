const projects = [
  // =====================================================
  // PROJECT 1: SIMPLE AI CHATBOT
  // =====================================================
  {
    id: "genai-chatbot",
    roleId: "genai-engineer",
    role: "GenAI Engineer",
    title: "Simple AI Chatbot",
    level: "Beginner",
    duration: "2-3 Days",

    description:
      "Build an interactive chatbot using Python and Streamlit that accepts user messages and generates responses.",

    objective:
      "Understand chatbot architecture, text processing, Python functions and interactive application development.",

    technologies: ["Python", "Streamlit"],

    overview:
      "Create a rule-based chatbot that receives user messages, identifies keywords and provides predefined responses. This project introduces the basic workflow behind conversational applications. It does not require a paid API or an external AI model.",

    learningObjectives: [
      "Understand how chatbots receive and process messages.",
      "Learn Python functions and conditional statements.",
      "Perform basic text processing.",
      "Build an interactive interface using Streamlit.",
      "Understand the difference between rule-based chatbots and LLM-powered chatbots."
    ],

    requirements: [
      "Python 3 installed",
      "Basic Python programming knowledge",
      "Understanding of variables and functions",
      "Knowledge of conditional statements",
      "VS Code or another Python editor"
    ],

    folderStructure: `simple-chatbot/
│
├── app.py
└── requirements.txt`,

    setup: [
      {
        title: "Create the project folder",
        explanation:
          "Create a folder for your chatbot project and open it in VS Code.",
        command: "mkdir simple-chatbot"
      },
      {
        title: "Create a virtual environment",
        explanation:
          "A virtual environment keeps the project's Python dependencies separate.",
        command: "python -m venv venv"
      },
      {
        title: "Activate the environment",
        explanation:
          "Activate the virtual environment before installing Streamlit.",
        command: "venv\\Scripts\\activate"
      },
      {
        title: "Install Streamlit",
        explanation:
          "Streamlit allows you to create a web interface using Python.",
        command: "pip install streamlit"
      }
    ],

    implementation: [
      {
        title: "Create app.py",
        explanation:
          "Create a Python file named app.py. This will contain the chatbot application.",
        code: `import streamlit as st

st.title("My First Chatbot")
st.write("Welcome! Start chatting below.")`
      },
      {
        title: "Create the response function",
        explanation:
          "The function accepts a message, converts it to lowercase and checks for keywords.",
        code: `def generate_response(message):

    message = message.lower()

    if "hello" in message or "hi" in message:
        return "Hello! How can I help you?"

    elif "name" in message:
        return "I am a Python chatbot."

    elif "help" in message:
        return "I can answer simple questions."

    elif "bye" in message:
        return "Goodbye! Have a great day."

    else:
        return "Sorry, I don't understand that question."`
      },
      {
        title: "Accept user input",
        explanation:
          "Use Streamlit's text input component to collect messages.",
        code: `user_message = st.text_input("Enter your message:")`
      },
      {
        title: "Display chatbot responses",
        explanation:
          "When a user enters a message, call the function and display the response.",
        code: `if user_message:
    response = generate_response(user_message)
    st.write("Chatbot:", response)`
      },
      {
        title: "Run the chatbot",
        explanation:
          "Start the Streamlit application from your terminal.",
        command: "streamlit run app.py"
      }
    ],

    completeCode: `import streamlit as st

st.title("My First Chatbot")
st.write("Welcome! Start chatting below.")

def generate_response(message):

    message = message.lower()

    if "hello" in message or "hi" in message:
        return "Hello! How can I help you?"

    elif "name" in message:
        return "I am a Python chatbot."

    elif "help" in message:
        return "I can answer simple questions."

    elif "bye" in message:
        return "Goodbye! Have a great day."

    else:
        return "Sorry, I don't understand that question."

user_message = st.text_input("Enter your message:")

if user_message:
    response = generate_response(user_message)
    st.write("Chatbot:", response)`,

    expectedOutput:
      "A web page containing a chatbot title, an input box and responses generated according to the user's messages.",

    testing: [
      {
        input: "Hello",
        expected: "Hello! How can I help you?"
      },
      {
        input: "What is your name?",
        expected: "I am a Python chatbot."
      },
      {
        input: "Can you help me?",
        expected: "I can answer simple questions."
      },
      {
        input: "Bye",
        expected: "Goodbye! Have a great day."
      }
    ],

    troubleshooting: [
      {
        problem: "Streamlit command not found",
        solution: "Activate your virtual environment and run pip install streamlit."
      },
      {
        problem: "ModuleNotFoundError",
        solution: "Install the missing package in the active virtual environment."
      },
      {
        problem: "Chatbot does not respond",
        solution: "Check the text input variable and the generate_response function."
      }
    ],

    enhancements: [
      "Add more predefined questions and answers.",
      "Display conversation history.",
      "Add a clear chat button.",
      "Use Streamlit session state to remember messages.",
      "Connect an LLM API in an advanced version."
    ],

    interviewQuestions: [
      {
        question: "What is a chatbot?",
        answer:
          "A chatbot is an application that communicates with users through text or voice and provides automated responses."
      },
      {
        question: "What is a rule-based chatbot?",
        answer:
          "A rule-based chatbot uses predefined rules and conditions to generate responses."
      },
      {
        question: "What is Streamlit?",
        answer:
          "Streamlit is a Python framework used to build interactive web applications."
      },
      {
        question: "How is an LLM chatbot different?",
        answer:
          "An LLM chatbot uses a trained language model to understand and generate responses, whereas a basic rule-based chatbot relies on predefined conditions."
      }
    ],

    outcome:
      "A working beginner-level chatbot with a Python-based response system and Streamlit interface."
  },

  // =====================================================
  // PROJECT 2: TEXT SUMMARIZER
  // =====================================================
  {
    id: "text-summarizer",
    roleId: "llm-engineer",
    role: "LLM Engineer",
    title: "Text Summarizer",
    level: "Beginner",
    duration: "2-3 Days",

    description:
      "Develop an application that extracts important sentences from long text and creates a shorter summary.",

    objective:
      "Understand Natural Language Processing, text preprocessing, sentence tokenization and extractive summarization.",

    technologies: ["Python", "NLTK"],

    overview:
      "Build an extractive text summarization application. The program analyzes word frequencies and identifies sentences containing important words. It then selects the most relevant sentences to create a shorter version of the original text.",

    learningObjectives: [
      "Understand Natural Language Processing.",
      "Learn text preprocessing techniques.",
      "Understand sentence tokenization.",
      "Calculate word frequency.",
      "Identify important sentences.",
      "Generate an extractive summary."
    ],

    requirements: [
      "Python 3",
      "Basic Python programming",
      "Knowledge of strings and lists",
      "Understanding of loops and dictionaries",
      "Basic NLP concepts"
    ],

    folderStructure: `text-summarizer/
│
├── app.py
└── requirements.txt`,

    setup: [
      {
        title: "Create the project folder",
        explanation: "Create a folder for the text summarization project.",
        command: "mkdir text-summarizer"
      },
      {
        title: "Install NLTK",
        explanation: "NLTK provides tools for processing natural language text.",
        command: "pip install nltk"
      }
    ],

    implementation: [
      {
        title: "Import required libraries",
        explanation:
          "Import NLTK sentence tokenization and Python utilities.",
        code: `import nltk
import re
from collections import Counter

nltk.download("punkt")
nltk.download("punkt_tab")
nltk.download("stopwords")

from nltk.tokenize import sent_tokenize
from nltk.corpus import stopwords`
      },
      {
        title: "Create the text preprocessing function",
        explanation:
          "Convert text into lowercase words and remove common words that do not contribute much to the summary.",
        code: `def preprocess_text(text):

    words = re.findall(r"\\b[a-zA-Z]+\\b", text.lower())

    stop_words = set(stopwords.words("english"))

    important_words = [
        word for word in words
        if word not in stop_words
    ]

    return important_words`
      },
      {
        title: "Calculate word frequency",
        explanation:
          "Count how frequently important words appear in the document.",
        code: `def calculate_frequency(text):

    words = preprocess_text(text)

    frequency = Counter(words)

    return frequency`
      },
      {
        title: "Generate the summary",
        explanation:
          "Calculate sentence scores using word frequencies and select the highest-scoring sentences.",
        code: `def summarize(text, number_of_sentences=3):

    sentences = sent_tokenize(text)

    frequency = calculate_frequency(text)

    scores = {}

    for sentence in sentences:

        words = preprocess_text(sentence)

        score = sum(
            frequency[word] for word in words
        )

        scores[sentence] = score

    selected = sorted(
        scores,
        key=scores.get,
        reverse=True
    )

    selected = selected[:number_of_sentences]

    return " ".join(
        sentence for sentence in sentences
        if sentence in selected
    )`
      },
      {
        title: "Create the application interface",
        explanation:
          "Accept a paragraph and display the generated summary.",
        code: `text = input("Enter your paragraph: ")

summary = summarize(text)

print("\\nOriginal Text:")
print(text)

print("\\nSummary:")
print(summary)`
      }
    ],

    completeCode: `import nltk
import re
from collections import Counter

nltk.download("punkt")
nltk.download("punkt_tab")
nltk.download("stopwords")

from nltk.tokenize import sent_tokenize
from nltk.corpus import stopwords

def preprocess_text(text):

    words = re.findall(r"\\b[a-zA-Z]+\\b", text.lower())

    stop_words = set(stopwords.words("english"))

    return [
        word for word in words
        if word not in stop_words
    ]

def summarize(text, number_of_sentences=3):

    sentences = sent_tokenize(text)

    words = preprocess_text(text)

    frequency = Counter(words)

    scores = {}

    for sentence in sentences:

        sentence_words = preprocess_text(sentence)

        score = sum(
            frequency[word] for word in sentence_words
        )

        scores[sentence] = score

    selected = sorted(
        scores,
        key=scores.get,
        reverse=True
    )[:number_of_sentences]

    return " ".join(
        sentence for sentence in sentences
        if sentence in selected
    )

text = input("Enter your paragraph: ")

if text.strip():
    print("\\nSummary:")
    print(summarize(text))
else:
    print("Please enter some text.")`,

    expectedOutput:
      "The application accepts a long paragraph and returns a shorter version containing selected important sentences.",

    testing: [
      {
        input: "A paragraph containing information about artificial intelligence, machine learning and data science.",
        expected: "A shorter paragraph containing sentences selected using word frequency."
      },
      {
        input: "An empty input",
        expected: "Please enter some text."
      }
    ],

    troubleshooting: [
      {
        problem: "NLTK resource not found",
        solution: "Download the required NLTK tokenizer and stopwords resources."
      },
      {
        problem: "Summary contains unexpected sentences",
        solution: "Check the sentence scoring and word frequency calculations."
      },
      {
        problem: "Input is too short",
        solution: "Provide a paragraph containing multiple meaningful sentences."
      }
    ],

    enhancements: [
      "Allow users to select summary length.",
      "Build a Streamlit interface.",
      "Allow text file uploads.",
      "Compare extractive and abstractive summarization.",
      "Experiment with transformer-based summarization models."
    ],

    interviewQuestions: [
      {
        question: "What is NLP?",
        answer:
          "Natural Language Processing is a field of AI that enables computers to process and understand human language."
      },
      {
        question: "What is tokenization?",
        answer:
          "Tokenization divides text into smaller units such as words or sentences."
      },
      {
        question: "What is extractive summarization?",
        answer:
          "It creates summaries by selecting important sentences from the original text."
      },
      {
        question: "What are stopwords?",
        answer:
          "Stopwords are common words such as 'the', 'is' and 'a' that are often removed during text preprocessing."
      }
    ],

    outcome:
      "A working text summarization application using basic NLP and sentence scoring."
  },

  // =====================================================
  // PROJECT 3: PERSONAL TASK ASSISTANT
  // =====================================================
  {
    id: "task-assistant",
    roleId: "ai-agent-developer",
    role: "AI Agent Developer",
    title: "Personal Task Assistant",
    level: "Beginner",
    duration: "2-3 Days",

    description:
      "Build a command-based assistant that can create, display, complete and delete personal tasks.",

    objective:
      "Understand task automation, command processing, data structures and simple agent-like workflows.",

    technologies: ["Python"],

    overview:
      "Create a personal task management assistant. Users can enter commands to manage their daily activities. The application processes each command and performs the requested operation using Python functions, lists and dictionaries.",

    learningObjectives: [
      "Understand basic task automation.",
      "Work with Python lists and dictionaries.",
      "Create reusable functions.",
      "Process commands using conditional statements.",
      "Manage application state.",
      "Understand the basic structure of an agent-like workflow."
    ],

    requirements: [
      "Python 3",
      "Variables and data types",
      "Lists and dictionaries",
      "Loops and conditional statements",
      "Python functions"
    ],

    folderStructure: `task-assistant/
│
└── assistant.py`,

    setup: [
      {
        title: "Create a project folder",
        explanation: "Create a folder named task-assistant.",
        command: "mkdir task-assistant"
      },
      {
        title: "Create the Python file",
        explanation: "Create assistant.py inside the project folder.",
        command: "python --version"
      }
    ],

    implementation: [
      {
        title: "Create the task storage",
        explanation:
          "Use a list to store tasks. Each task is represented by a dictionary.",
        code: `tasks = []

# Example task:
# {
#     "name": "Learn Python",
#     "completed": False
# }`
      },
      {
        title: "Create the add-task function",
        explanation:
          "Accept a task name and add it to the task list.",
        code: `def add_task(name):

    task = {
        "name": name,
        "completed": False
    }

    tasks.append(task)

    print("Task added successfully.")`
      },
      {
        title: "Create the view-task function",
        explanation:
          "Display all stored tasks along with their completion status.",
        code: `def view_tasks():

    if not tasks:
        print("No tasks available.")
        return

    for index, task in enumerate(tasks, start=1):

        status = "Completed" if task["completed"] else "Pending"

        print(index, task["name"], "-", status)`
      },
      {
        title: "Create the complete-task function",
        explanation:
          "Allow users to mark a task as completed by selecting its number.",
        code: `def complete_task(number):

    if 1 <= number <= len(tasks):

        tasks[number - 1]["completed"] = True

        print("Task completed.")

    else:
        print("Invalid task number.")`
      },
      {
        title: "Create the command interface",
        explanation:
          "Use a loop to continuously accept user commands until the user chooses to exit.",
        code: `while True:

    print("\\n1. Add Task")
    print("2. View Tasks")
    print("3. Complete Task")
    print("4. Exit")

    choice = input("Enter choice: ")

    if choice == "1":

        name = input("Enter task: ")
        add_task(name)

    elif choice == "2":

        view_tasks()

    elif choice == "3":

        number = int(input("Enter task number: "))
        complete_task(number)

    elif choice == "4":

        print("Goodbye!")
        break

    else:
        print("Invalid choice.")`
      }
    ],

    completeCode: `tasks = []

def add_task(name):

    task = {
        "name": name,
        "completed": False
    }

    tasks.append(task)

    print("Task added successfully.")

def view_tasks():

    if not tasks:
        print("No tasks available.")
        return

    for index, task in enumerate(tasks, start=1):

        status = "Completed" if task["completed"] else "Pending"

        print(index, task["name"], "-", status)

def complete_task(number):

    if 1 <= number <= len(tasks):

        tasks[number - 1]["completed"] = True

        print("Task completed.")

    else:
        print("Invalid task number.")

while True:

    print("\\n1. Add Task")
    print("2. View Tasks")
    print("3. Complete Task")
    print("4. Exit")

    choice = input("Enter choice: ")

    if choice == "1":

        name = input("Enter task: ")
        add_task(name)

    elif choice == "2":

        view_tasks()

    elif choice == "3":

        try:
            number = int(input("Enter task number: "))
            complete_task(number)
        except ValueError:
            print("Enter a valid number.")

    elif choice == "4":

        print("Goodbye!")
        break

    else:
        print("Invalid choice.")`,

    expectedOutput:
      "A menu-driven Python application that allows users to add tasks, view pending tasks and mark tasks as completed.",

    testing: [
      {
        input: "Add Task: Learn Python",
        expected: "Task added successfully."
      },
      {
        input: "View Tasks",
        expected: "1 Learn Python - Pending"
      },
      {
        input: "Complete Task: 1",
        expected: "Task completed."
      }
    ],

    troubleshooting: [
      {
        problem: "IndexError",
        solution: "Check whether the entered task number exists before accessing the list."
      },
      {
        problem: "ValueError",
        solution: "Validate numeric input using try-except."
      },
      {
        problem: "Tasks disappear after closing the program",
        solution: "The current version stores tasks in memory. Add JSON or database storage for persistence."
      }
    ],

    enhancements: [
      "Add task deletion.",
      "Add due dates and priorities.",
      "Save tasks in a JSON file.",
      "Create a Streamlit interface.",
      "Add natural language command processing."
    ],

    interviewQuestions: [
      {
        question: "What is a Python dictionary?",
        answer:
          "A dictionary stores information as key-value pairs."
      },
      {
        question: "Why use functions?",
        answer:
          "Functions organize code into reusable blocks and make applications easier to maintain."
      },
      {
        question: "What is automation?",
        answer:
          "Automation means performing tasks automatically using predefined instructions or software."
      },
      {
        question: "Is this a real AI agent?",
        answer:
          "This is a basic command-based assistant demonstrating agent-like workflows. It does not use an autonomous AI model."
      }
    ],

    outcome:
      "A working personal task assistant that processes commands and manages tasks."
  },

  // =====================================================
  // PROJECT 4: HOUSE PRICE PREDICTION
  // =====================================================
  {
    id: "house-price-prediction",
    roleId: "machine-learning-engineer",
    role: "Machine Learning Engineer",
    title: "House Price Prediction",
    level: "Beginner",
    duration: "3-4 Days",

    description:
      "Develop a machine learning model that predicts house prices using property information.",

    objective:
      "Understand supervised learning, regression, data preprocessing, model training and model evaluation.",

    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Scikit-learn"
    ],

    overview:
      "Build a supervised machine learning application using Linear Regression. The model learns the relationship between house features such as area and number of bedrooms and their prices. After training, it predicts prices for new property information.",

    learningObjectives: [
      "Understand supervised machine learning.",
      "Explore datasets using Pandas.",
      "Perform data cleaning.",
      "Understand independent and dependent variables.",
      "Split data into training and testing sets.",
      "Train a Linear Regression model.",
      "Evaluate prediction performance."
    ],

    requirements: [
      "Python basics",
      "Basic statistics",
      "Understanding of datasets",
      "Basic Pandas knowledge",
      "Basic understanding of machine learning"
    ],

    folderStructure: `house-price-prediction/
│
├── dataset.csv
├── train.py
├── predict.py
└── requirements.txt`,

    setup: [
      {
        title: "Create project folder",
        explanation: "Create a folder for the machine learning project.",
        command: "mkdir house-price-prediction"
      },
      {
        title: "Install libraries",
        explanation:
          "Install Pandas, NumPy and Scikit-learn for data analysis and model training.",
        command: "pip install pandas numpy scikit-learn matplotlib"
      }
    ],

    implementation: [
      {
        title: "Load the dataset",
        explanation:
          "Create a CSV file containing house area, bedrooms and price. Load the dataset using Pandas.",
        code: `import pandas as pd

data = pd.read_csv("dataset.csv")

print(data.head())
print(data.info())`
      },
      {
        title: "Explore and clean the data",
        explanation:
          "Check missing values and understand the structure of the dataset.",
        code: `print(data.isnull().sum())

data = data.dropna()

print(data.describe())`
      },
      {
        title: "Select features and target",
        explanation:
          "Use area and bedrooms as input features. The house price is the target variable.",
        code: `X = data[["area", "bedrooms"]]

y = data["price"]`
      },
      {
        title: "Split the dataset",
        explanation:
          "Divide the data into training and testing sets so that model performance can be evaluated on unseen data.",
        code: `from sklearn.model_selection import train_test_split

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)`
      },
      {
        title: "Train the Linear Regression model",
        explanation:
          "Create a Linear Regression model and train it using the training dataset.",
        code: `from sklearn.linear_model import LinearRegression

model = LinearRegression()

model.fit(X_train, y_train)`
      },
      {
        title: "Evaluate the model",
        explanation:
          "Use R-squared and Mean Absolute Error to understand prediction performance.",
        code: `from sklearn.metrics import mean_absolute_error, r2_score

predictions = model.predict(X_test)

print("MAE:", mean_absolute_error(y_test, predictions))

print("R2 Score:", r2_score(y_test, predictions))`
      },
      {
        title: "Predict a new house price",
        explanation:
          "Pass new property details to the trained model to generate a prediction.",
        code: `new_house = pd.DataFrame(
    [[1500, 3]],
    columns=["area", "bedrooms"]
)

predicted_price = model.predict(new_house)

print("Predicted Price:", predicted_price[0])`
      }
    ],

    completeCode: `import pandas as pd

from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, r2_score

data = pd.read_csv("dataset.csv")

data = data.dropna()

X = data[["area", "bedrooms"]]

y = data["price"]

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

model = LinearRegression()

model.fit(X_train, y_train)

predictions = model.predict(X_test)

print("Mean Absolute Error:",
      mean_absolute_error(y_test, predictions))

print("R2 Score:", r2_score(y_test, predictions))

new_house = pd.DataFrame(
    [[1500, 3]],
    columns=["area", "bedrooms"]
)

print("Predicted Price:", model.predict(new_house)[0])`,

    expectedOutput:
      "The application displays dataset information, model evaluation metrics and a predicted price for a new house.",

    testing: [
      {
        input: "House area: 1500, Bedrooms: 3",
        expected: "A numerical predicted house price."
      },
      {
        input: "Dataset contains missing values",
        expected: "Missing rows are removed before model training."
      }
    ],

    troubleshooting: [
      {
        problem: "FileNotFoundError",
        solution: "Make sure dataset.csv is in the correct project directory."
      },
      {
        problem: "KeyError: area",
        solution: "Check the exact column names in your CSV file."
      },
      {
        problem: "Model gives poor predictions",
        solution: "Inspect the dataset, check outliers and experiment with additional features."
      }
    ],

    enhancements: [
      "Use additional features such as location and age.",
      "Create visualizations using Matplotlib.",
      "Compare Linear Regression with Decision Trees.",
      "Save the trained model using Joblib.",
      "Build a prediction interface using Streamlit."
    ],

    interviewQuestions: [
      {
        question: "What is supervised learning?",
        answer:
          "Supervised learning trains a model using labelled data containing input features and known outputs."
      },
      {
        question: "What is Linear Regression?",
        answer:
          "Linear Regression is an algorithm used to model the relationship between input variables and a continuous target."
      },
      {
        question: "Why split a dataset?",
        answer:
          "To train the model on one portion and evaluate its performance on unseen data."
      },
      {
        question: "What is MAE?",
        answer:
          "Mean Absolute Error measures the average absolute difference between actual and predicted values."
      }
    ],

    outcome:
      "A trained Linear Regression model that predicts house prices using property features."
  },

  // =====================================================
  // PROJECT 5: AI NOTES MANAGER
  // =====================================================
  {
    id: "ai-web-app",
    roleId: "ai-application-developer",
    role: "AI Application Developer",
    title: "AI Notes Manager",
    level: "Beginner",
    duration: "4-5 Days",

    description:
      "Create a full-stack notes management application using React and FastAPI.",

    objective:
      "Understand frontend development, backend APIs, HTTP requests and full-stack application integration.",

    technologies: [
      "React",
      "JavaScript",
      "Python",
      "FastAPI",
      "CSS"
    ],

    overview:
      "Develop a web application where users can create, view and delete notes. React handles the user interface while FastAPI provides backend endpoints. The first version uses in-memory storage to demonstrate frontend-backend communication.",

    learningObjectives: [
      "Understand React components.",
      "Work with React state.",
      "Create forms and handle user input.",
      "Understand REST APIs.",
      "Build endpoints using FastAPI.",
      "Connect a frontend to a backend.",
      "Understand CRUD operations."
    ],

    requirements: [
      "Basic HTML and CSS",
      "JavaScript fundamentals",
      "Basic React knowledge",
      "Python fundamentals",
      "Understanding of HTTP requests"
    ],

    folderStructure: `ai-notes-manager/
│
├── frontend/
│   └── src/
│       └── App.jsx
│
└── backend/
    └── main.py`,

    setup: [
      {
        title: "Create the backend folder",
        explanation: "Create a separate folder for the FastAPI application.",
        command: "mkdir backend"
      },
      {
        title: "Install FastAPI",
        explanation:
          "Install FastAPI and Uvicorn to build and run the backend.",
        command: "pip install fastapi uvicorn"
      },
      {
        title: "Create the frontend",
        explanation:
          "Create a React application using Vite.",
        command: "npm create vite@latest frontend -- --template react"
      },
      {
        title: "Install frontend dependencies",
        explanation: "Move into the frontend folder and install packages.",
        command: "cd frontend && npm install"
      }
    ],

    implementation: [
      {
        title: "Create the FastAPI backend",
        explanation:
          "Create main.py and define an application with a list to store notes.",
        code: `from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"]
)

notes = []

@app.get("/notes")
def get_notes():
    return notes`
      },
      {
        title: "Create the add-note endpoint",
        explanation:
          "Use a POST endpoint to receive and store new notes.",
        code: `from pydantic import BaseModel

class Note(BaseModel):
    content: str

@app.post("/notes")
def add_note(note: Note):

    new_note = {
        "id": len(notes) + 1,
        "content": note.content
    }

    notes.append(new_note)

    return new_note`
      },
      {
        title: "Create the delete-note endpoint",
        explanation:
          "Use a DELETE endpoint to remove a note by its ID.",
        code: `@app.delete("/notes/{note_id}")
def delete_note(note_id: int):

    global notes

    notes = [
        note for note in notes
        if note["id"] != note_id
    ]

    return {"message": "Note deleted"}`
      },
      {
        title: "Create the React interface",
        explanation:
          "Create a text input, button and list to display notes.",
        code: `import { useEffect, useState } from "react";

function App() {

  const [notes, setNotes] = useState([]);
  const [content, setContent] = useState("");

  async function loadNotes() {
    const response = await fetch("http://localhost:8000/notes");
    const data = await response.json();
    setNotes(data);
  }

  useEffect(() => {
    loadNotes();
  }, []);

  async function addNote() {

    if (!content.trim()) return;

    await fetch("http://localhost:8000/notes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ content })
    });

    setContent("");
    loadNotes();
  }

  async function deleteNote(id) {

    await fetch(
      "http://localhost:8000/notes/" + id,
      { method: "DELETE" }
    );

    loadNotes();
  }

  return (
    <div>
      <h1>My Notes Manager</h1>

      <input
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Enter a note"
      />

      <button onClick={addNote}>Add Note</button>

      {notes.map((note) => (
        <div key={note.id}>
          <p>{note.content}</p>
          <button onClick={() => deleteNote(note.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;`
      },
      {
        title: "Start the backend",
        explanation:
          "Run the FastAPI server. Its interactive API documentation will be available through /docs.",
        command: "uvicorn main:app --reload"
      },
      {
        title: "Start the frontend",
        explanation:
          "Open another terminal inside the frontend folder and start React.",
        command: "npm run dev"
      }
    ],

    completeCode:
      "Combine the FastAPI endpoints from Steps 1-3 in backend/main.py and the React component from Step 4 in frontend/src/App.jsx.",

    expectedOutput:
      "A web application where users can add notes, view existing notes and delete notes through a React interface connected to FastAPI.",

    testing: [
      {
        input: "Add a note: Learn React",
        expected: "The note appears in the notes list."
      },
      {
        input: "Add another note: Learn FastAPI",
        expected: "Both notes appear."
      },
      {
        input: "Delete the first note",
        expected: "The selected note disappears."
      }
    ],

    troubleshooting: [
      {
        problem: "CORS error",
        solution: "Check the backend CORS configuration and frontend origin."
      },
      {
        problem: "Failed to fetch",
        solution: "Confirm that FastAPI is running on port 8000."
      },
      {
        problem: "Notes are lost after restarting the backend",
        solution: "The current version uses in-memory storage. Integrate SQLite or PostgreSQL for permanent storage."
      }
    ],

    enhancements: [
      "Add edit-note functionality.",
      "Connect SQLite or PostgreSQL.",
      "Add user authentication.",
      "Add search and filtering.",
      "Integrate an AI API to summarize notes."
    ],

    interviewQuestions: [
      {
        question: "What is React?",
        answer:
          "React is a JavaScript library for building user interfaces using reusable components."
      },
      {
        question: "What is FastAPI?",
        answer:
          "FastAPI is a Python framework for developing APIs."
      },
      {
        question: "What is a REST API?",
        answer:
          "A REST API allows applications to communicate using HTTP methods and structured data."
      },
      {
        question: "What is CORS?",
        answer:
          "Cross-Origin Resource Sharing is a browser security mechanism that controls requests between different origins."
      }
    ],

    outcome:
      "A working full-stack notes application demonstrating React and FastAPI integration."
  },

  // =====================================================
  // PROJECT 6: ML MODEL DEPLOYMENT
  // =====================================================
  {
    id: "ml-model-deployment",
    roleId: "mlops-engineer",
    role: "MLOps Engineer",
    title: "ML Model Deployment",
    level: "Beginner",
    duration: "3-4 Days",

    description:
      "Train a machine learning model, save it and make predictions available through a FastAPI endpoint.",

    objective:
      "Understand the machine learning deployment workflow, model serialization, API development and model serving.",

    technologies: [
      "Python",
      "Pandas",
      "Scikit-learn",
      "Joblib",
      "FastAPI",
      "Uvicorn"
    ],

    overview:
      "Build a simple end-to-end machine learning deployment project. First, train a regression model using a dataset. Save the model using Joblib. Then create a FastAPI backend that loads the saved model and accepts prediction requests.",

    learningObjectives: [
      "Understand the model training workflow.",
      "Train a machine learning model.",
      "Save models using Joblib.",
      "Load saved models.",
      "Build REST API endpoints.",
      "Accept prediction requests.",
      "Test deployed model endpoints."
    ],

    requirements: [
      "Python basics",
      "Basic Pandas knowledge",
      "Basic machine learning concepts",
      "Understanding of regression",
      "Basic REST API knowledge"
    ],

    folderStructure: `ml-model-deployment/
│
├── dataset.csv
├── train.py
├── main.py
└── house_model.pkl`,

    setup: [
      {
        title: "Create project folder",
        explanation: "Create the project directory.",
        command: "mkdir ml-model-deployment"
      },
      {
        title: "Install dependencies",
        explanation:
          "Install the libraries required for training and serving the model.",
        command: "pip install pandas scikit-learn joblib fastapi uvicorn"
      }
    ],

    implementation: [
      {
        title: "Load and prepare the dataset",
        explanation:
          "Read the dataset and select the input features and target variable.",
        code: `import pandas as pd

data = pd.read_csv("dataset.csv")

data = data.dropna()

X = data[["area", "bedrooms"]]

y = data["price"]`
      },
      {
        title: "Train the machine learning model",
        explanation:
          "Create and train a Linear Regression model using the dataset.",
        code: `from sklearn.linear_model import LinearRegression

model = LinearRegression()

model.fit(X, y)`
      },
      {
        title: "Save the trained model",
        explanation:
          "Use Joblib to serialize the trained model so that it can be loaded by another application.",
        code: `import joblib

joblib.dump(model, "house_model.pkl")

print("Model saved successfully.")`
      },
      {
        title: "Create the FastAPI application",
        explanation:
          "Create main.py and load the saved model.",
        code: `from fastapi import FastAPI
from pydantic import BaseModel
import joblib
import pandas as pd

app = FastAPI()

model = joblib.load("house_model.pkl")

class HouseInput(BaseModel):
    area: float
    bedrooms: int

@app.get("/")
def home():
    return {"message": "ML Prediction API is running"}`
      },
      {
        title: "Create the prediction endpoint",
        explanation:
          "Accept house information through a POST request and return the model prediction.",
        code: `@app.post("/predict")
def predict(data: HouseInput):

    input_data = pd.DataFrame(
        [[data.area, data.bedrooms]],
        columns=["area", "bedrooms"]
    )

    prediction = model.predict(input_data)

    return {
        "predicted_price": float(prediction[0])
    }`
      },
      {
        title: "Run the API",
        explanation:
          "Start the FastAPI application using Uvicorn.",
        command: "uvicorn main:app --reload"
      },
      {
        title: "Test the API",
        explanation:
          "Open the interactive API documentation and send a prediction request.",
        command: "http://127.0.0.1:8000/docs"
      }
    ],

    completeCode:
      "Combine the training code from Steps 1-3 into train.py and the FastAPI code from Steps 4-5 into main.py. Run train.py before starting the API.",

    expectedOutput:
      "A running API that accepts house features and returns a predicted price from the trained machine learning model.",

    testing: [
      {
        input: "POST /predict with area: 1500 and bedrooms: 3",
        expected: "A JSON response containing predicted_price."
      },
      {
        input: "GET /",
        expected: "ML Prediction API is running."
      }
    ],

    troubleshooting: [
      {
        problem: "Model file not found",
        solution: "Run train.py first and confirm house_model.pkl is in the correct directory."
      },
      {
        problem: "Import error",
        solution: "Install the required dependencies in your active Python environment."
      },
      {
        problem: "API returns validation error",
        solution: "Check that the JSON request contains area and bedrooms with valid values."
      }
    ],

    enhancements: [
      "Add model evaluation before saving.",
      "Create a prediction history.",
      "Add input validation.",
      "Add logging and error handling.",
      "Containerize the application using Docker.",
      "Deploy the API to a cloud hosting platform."
    ],

    interviewQuestions: [
      {
        question: "What is MLOps?",
        answer:
          "MLOps combines machine learning, software engineering and operational practices to manage the machine learning lifecycle."
      },
      {
        question: "What is model serialization?",
        answer:
          "Model serialization converts a trained model into a file that can be stored and loaded later."
      },
      {
        question: "What is Joblib?",
        answer:
          "Joblib is a Python library commonly used to save and load objects such as trained machine learning models."
      },
      {
        question: "What is model serving?",
        answer:
          "Model serving makes a trained machine learning model available to applications through an interface such as an API."
      }
    ],

    outcome:
      "A trained machine learning model exposed through a working FastAPI prediction service."
  }
];

export default projects;