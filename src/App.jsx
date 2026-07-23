import { useState } from "react";

import { CORE_CONCEPTS } from "./data.js";
import { EXAMPLES } from "./data.js";
import CoreConcepts from "./components/CoreConcepts.jsx";
import Header from "./components/Header.jsx";
import TabButton from "./components/TabButton.jsx";

import { adjective } from "./components/Header.jsx";

function App() {
  let [currentId, setCurrentId] = useState();
  function ClickHandler(buttonId) {
    setCurrentId(buttonId);
  }

  return (
    <div>
      <Header />
      <main>
        <section id="core-concepts">
          <h2>{adjective} Concepts</h2>
          <ul>
            {CORE_CONCEPTS.map((item) => (
              <CoreConcepts {...item} key={item.title}/>
            ))}
          </ul>
        </section>
        <section id="examples">
          <h2>Examples</h2>
          <menu>
            <TabButton
              click={() => ClickHandler("components")}
              isActive={currentId === "components"}
            >
              Components
            </TabButton>
            <TabButton
              click={() => ClickHandler("jsx")}
              isActive={currentId === "jsx"}
            >
              JSX
            </TabButton>
            <TabButton
              click={() => ClickHandler("props")}
              isActive={currentId === "props"}
            >
              Props
            </TabButton>
            <TabButton
              click={() => ClickHandler("state")}
              isActive={currentId === "state"}
            >
              State
            </TabButton>
          </menu>
          {!currentId ? (
            <p>Please select a topic!</p>
          ) : (
            <div id="tab-content">
              <h3>{EXAMPLES[currentId].title}</h3>
              <p>{EXAMPLES[currentId].desc}</p>
              <pre>
                <code>{EXAMPLES[currentId].code}</code>
              </pre>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
