## parses: tree

```
Program[0,62] sourceType="module"
  body[0]: VariableDeclaration[0,20] kind="const"
    declarations: VariableDeclarator[6,19]
      id: Identifier[6,11] name="calls"
      init: JSXElement[14,19]
        openingElement: JSXOpeningElement[14,19] selfClosing
          name: JSXIdentifier[15,16] name="a"
  body[1]: FunctionDeclaration[21,61] async
    id: Identifier[36,40] name="load"
    body: BlockStatement[43,61]
      body: ReturnStatement[46,59]
        argument: JSXElement[53,58]
          openingElement: JSXOpeningElement[53,58] selfClosing
            name: JSXIdentifier[54,55] name="b"
```

## prints {"mode":"beautify"}: code

```
const calls = <a />;
async function load() {
  return <b />;
}
```

## prints {"mode":"minify"}: code

```
const calls=<a/>;async function load(){return<b/>}
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
import { jsx as _jsx } from "react/jsx-runtime";
const calls = /*#__PURE__*/_jsx("a", {});
async function load() {
  return /*#__PURE__*/_jsx("b", {});
}
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
const calls=/*#__PURE__*/React.createElement("a",null);async function load(){return/*#__PURE__*/React.createElement("b",null)}
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
import{jsxDEV as _jsxDEV}from"react/jsx-dev-runtime";const calls=/*#__PURE__*/_jsxDEV("a",{},void 0,false);async function load(){return/*#__PURE__*/_jsxDEV("b",{},void 0,false)}
```
