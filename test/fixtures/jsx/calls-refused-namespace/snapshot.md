## parses: tree

```
Program[0,23] sourceType="module"
  body: VariableDeclaration[0,22] kind="const"
    declarations: VariableDeclarator[6,21]
      id: Identifier[6,11] name="calls"
      init: JSXElement[14,21]
        openingElement: JSXOpeningElement[14,21] selfClosing
          name: JSXNamespacedName[15,18]
            namespace: JSXIdentifier[15,16] name="b"
            name: JSXIdentifier[17,18] name="c"
```

## prints {"mode":"beautify"}: code

```
const calls = <b:c />;
```

## prints {"mode":"minify"}: code

```
const calls=<b:c/>;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
import { jsx as _jsx } from "react/jsx-runtime";
const calls = /*#__PURE__*/_jsx("b:c", {});
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
const calls=/*#__PURE__*/React.createElement("b:c",null);
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
import{jsxDEV as _jsxDEV}from"react/jsx-dev-runtime";const calls=/*#__PURE__*/_jsxDEV("b:c",{},void 0,false);
```
