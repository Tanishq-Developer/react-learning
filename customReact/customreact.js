function customRender(reactarElement, container) {
  /*const deomElement = document.createElement(reactElement.type);

  deomElement.innerHTML = reactElement.Childen;
  deomElement.setAttribute("href", reactElement.props.href);
  deomElement.setAttribute("target", reactElement.props.target);

  container.appendChild(deomElement);*/

  const domElement = document.createElement(reactElement.type);
  domElement.innerHTML = reactElement.Childen;
  for (const props in reactElement.props) {
    if (props === "children") continue;
    domElement.setAttribute(props, reactElement.props[props]);
  }
  container.appendChild(domElement);
}
const reactElement = {
  type: "a",
  props: {
    href: "http://google.com",
    target: "_blank",
  },
  Childen: "click me to visit google",
};

const mainContainer = document.querySelector("#root");

customRender(reactElement, mainContainer);
