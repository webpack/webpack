## parses: tree

```
Program[0,144] sourceType="module"
  body: VariableDeclaration[0,143] kind="const"
    declarations: VariableDeclarator[6,142]
      id: Identifier[6,9] name="tag"
      init: JSXElement[12,142]
        openingElement: JSXOpeningElement[12,114]
          name: JSXIdentifier[13,14] name="a"
          attributes[0]: JSXAttribute[25,63]
            name: JSXIdentifier[25,26] name="b"
            value: Literal[60,63] value="c" raw="\"c\""
          attributes[1]: JSXSpreadAttribute[75,103]
            argument: Identifier[89,90] name="d"
        children: JSXText[114,118] value="text" raw="text"
        closingElement: JSXClosingElement[118,142]
          name: JSXIdentifier[132,133] name="a"
```

## prints {"mode":"beautify"}: code

```
const tag = (
  <a b="c" {...d}>
    text
  </a>
);
```

## prints {"mode":"minify"}: code

```
const tag=<a b="c"{...d}>text</a>;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
import { jsx as _jsx } from "react/jsx-runtime";
const tag = /*#__PURE__*/_jsx("a", { b: "c", ...d, children: "text" });
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
const tag=/*#__PURE__*/React.createElement("a",{b:"c",...d},"text");
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
import{jsxDEV as _jsxDEV}from"react/jsx-dev-runtime";const tag=/*#__PURE__*/_jsxDEV("a",{b:"c",...d,children:"text"},void 0,false);
```
