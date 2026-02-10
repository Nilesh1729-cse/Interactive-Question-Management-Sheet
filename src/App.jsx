import React, { useState } from "react";
import {
  DragDropContext,
  Droppable,
  Draggable
} from "@hello-pangea/dnd";

const initialData = [
  {
    id: 1,
    name: "Arrays",
    subTopics: [
      {
        id: 11,
        name: "Basics",
        questions: [
          "What is an array?",
          "Array vs Linked List"
        ]
      }
    ]
  }
];

function App() {
  const [topics, setTopics] = useState(initialData);
  const [newTopic, setNewTopic] = useState("");

  const onDragEnd = (result) => {
    if (!result.destination) return;

    const items = Array.from(topics);
    const [movedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, movedItem);

    setTopics(items);
  };

  const addTopic = () => {
    if (newTopic === "") return;

    setTopics([
      ...topics,
      {
        id: Date.now(),
        name: newTopic,
        subTopics: []
      }
    ]);

    setNewTopic("");
  };

  return (
    <div className="app">
      <h1>Question Management Sheet</h1>

      <input
        type="text"
        placeholder="Enter new topic"
        value={newTopic}
        onChange={(e) => setNewTopic(e.target.value)}
      />

      <button onClick={addTopic} style={{ marginLeft: "10px" }}>
        Add Topic
      </button>

      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="topics">
          {(provided) => (
            <div
              ref={provided.innerRef}
              {...provided.droppableProps}
            >
              {topics.map((topic, index) => (
                <Draggable
                  key={topic.id}
                  draggableId={String(topic.id)}
                  index={index}
                >
                  {(provided) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                      className="topic"
                    >
                      <h2>
                        {topic.name}
                        <button
                          className="delete-btn"
                          onClick={() => {
                            setTopics(
                              topics.filter((t) => t.id !== topic.id)
                            );
                          }}
                          style={{ marginLeft: "10px" }}
                        >
                          Delete Topic
                        </button>
                      </h2>

                      <input
                        type="text"
                        placeholder="Enter sub-topic and press Enter"
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && e.target.value !== "") {
                            topic.subTopics.push({
                              id: Date.now(),
                              name: e.target.value,
                              questions: []
                            });
                            setTopics([...topics]);
                            e.target.value = "";
                          }
                        }}
                      />

                      {topic.subTopics.map((sub) => (
                        <div key={sub.id} className="subtopic">
                          <h3>{sub.name}</h3>

                          <ul>
                            {sub.questions.map((q, i) => (
                              <li key={i}>
                                {q}
                                <button
                                  className="delete-btn"
                                  onClick={() => {
                                    sub.questions.splice(i, 1);
                                    setTopics([...topics]);
                                  }}
                                  style={{ marginLeft: "10px" }}
                                >
                                  ❌
                                </button>
                              </li>
                            ))}
                          </ul>

                          <input
                            type="text"
                            placeholder="Enter question and press Enter"
                            onKeyDown={(e) => {
                              if (e.key === "Enter" && e.target.value !== "") {
                                sub.questions.push(e.target.value);
                                setTopics([...topics]);
                                e.target.value = "";
                              }
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </Draggable>
              ))}

              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  );
}

export default App;
