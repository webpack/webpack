## parses: tree

```
Program[0,70] sourceType="module"
  body[0]: VariableDeclaration[0,33] kind="const"
    declarations: VariableDeclarator[6,32]
      id: Identifier[6,10] name="text"
      init: JSXElement[13,32]
        openingElement: JSXOpeningElement[13,16]
          name: JSXIdentifier[14,15] name="p"
        children: JSXText[16,28] value="\n\ta\n\tb\rc\n" raw="\r\n\ta\r\n\tb\rc\r\n"
        closingElement: JSXClosingElement[28,32]
          name: JSXIdentifier[30,31] name="p"
  body[1]: VariableDeclaration[35,68] kind="const"
    declarations: VariableDeclarator[41,67]
      id: Identifier[41,50] name="attribute"
      init: JSXElement[53,67]
        openingElement: JSXOpeningElement[53,67] selfClosing
          name: JSXIdentifier[54,55] name="a"
          attributes: JSXAttribute[56,64]
            name: JSXIdentifier[56,57] name="b"
            value: Literal[58,64] value="c\r\nd" raw="\"c\r\nd\""
```

## prints {"mode":"beautify"}: code

```
const text = <p>a b c</p>;

const attribute = (
  <a
    b="c\r
d"
  />
);
```

## prints {"mode":"minify"}: code

```
const text=<p>a b c</p>;const attribute=<a b="c\r
d"/>;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
import { jsx as _jsx } from "react/jsx-runtime";
const text = /*#__PURE__*/_jsx("p", { children: "a b c" });

const attribute = /*#__PURE__*/_jsx("a", { b: "c\r\nd" });
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
const text=/*#__PURE__*/React.createElement("p",null,"a b c");const attribute=/*#__PURE__*/React.createElement("a",{b:"c\r\nd"});
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
import{jsxDEV as _jsxDEV}from"react/jsx-dev-runtime";const text=/*#__PURE__*/_jsxDEV("p",{children:"a b c"},void 0,false);const attribute=/*#__PURE__*/_jsxDEV("a",{b:"c\r\nd"},void 0,false);
```
