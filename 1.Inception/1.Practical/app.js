// Part 2 : React Element From external JS -> Child/Sibling Element
const parent = React.createElement("div", { id: "parent" }, [
  React.createElement("div", { id: "child1" }, [
    React.createElement("h1", {}, "I'm from child1 h1 tag"),
    React.createElement("h2", {}, "I'm from child1 h2 tag"),
  ]),
  ,
  React.createElement("div", { id: "child2" }, [
    React.createElement("h1", {}, "I'm from child2 h1 tag"),
    React.createElement("h2", {}, "I'm from child2 h2 tag"),
  ]),
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);

// Part 1 : React Element From external JS

// const heading = React.createElement("h1",{id:"heading"},"Hello World From React.js!")
// console.log(heading);
// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(heading);
