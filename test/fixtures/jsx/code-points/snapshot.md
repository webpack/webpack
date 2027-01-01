## parses: tree

```
Program[0,101] sourceType="module"
  body[0]: VariableDeclaration[0,75] kind="const"
    declarations: VariableDeclarator[6,74]
      id: Identifier[6,10] name="text"
      init: JSXElement[13,74]
        openingElement: JSXOpeningElement[13,30]
          name: JSXIdentifier[14,15] name="a"
          attributes: JSXAttribute[16,29]
            name: JSXIdentifier[16,17] name="b"
            value: Literal[18,29] value="😀" raw="\"&#x1F600;\""
        children: JSXText[30,70] value="😀􏿿&#1114112;&__proto__;" raw="&#128512;&#1114111;&#1114112;&__proto__;"
        closingElement: JSXClosingElement[70,74]
          name: JSXIdentifier[72,73] name="a"
  body[1]: VariableDeclaration[76,100] kind="const"
    declarations: VariableDeclarator[82,99]
      id: Identifier[82,86] name="name"
      init: JSXElement[89,99]
        openingElement: JSXOpeningElement[89,99] selfClosing
          name: JSXIdentifier[90,93] name="𠮷a"
          attributes: JSXAttribute[94,96]
            name: JSXIdentifier[94,96] name="𠮷"
```

## prints {"mode":"beautify"}: code

```
const text = <a b="&#x1F600;">&#128512;&#1114111;&#1114112;&__proto__;</a>;
const name = <𠮷a 𠮷 />;
```

## prints {"mode":"minify"}: code

```
const text=<a b="&#x1F600;">&#128512;&#1114111;&#1114112;&__proto__;</a>;const name=<𠮷a 𠮷/>;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
import { jsx as _jsx } from "react/jsx-runtime";
const text =
  /*#__PURE__*/_jsx("a", { b: "😀", children: "😀􏿿&#1114112;&__proto__;" });
const name = /*#__PURE__*/_jsx(𠮷a, { "𠮷": true });
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
const text=/*#__PURE__*/React.createElement("a",{b:"😀"},"😀􏿿&#1114112;&__proto__;");const name=/*#__PURE__*/React.createElement(𠮷a,{"𠮷":true});
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
import{jsxDEV as _jsxDEV}from"react/jsx-dev-runtime";const text=/*#__PURE__*/_jsxDEV("a",{b:"😀",children:"😀􏿿&#1114112;&__proto__;"},void 0,false);const name=/*#__PURE__*/_jsxDEV(𠮷a,{"𠮷":true},void 0,false);
```
