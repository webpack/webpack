## parses: tree

```
Program[0,25] sourceType="module"
  body: VariableDeclaration[0,24] kind="const"
    declarations: VariableDeclarator[6,23]
      id: Identifier[6,11] name="calls"
      init: JSXElement[14,23]
        openingElement: JSXOpeningElement[14,23] selfClosing
          name: JSXIdentifier[15,16] name="a"
          attributes: JSXAttribute[17,20]
            name: JSXNamespacedName[17,20]
              namespace: JSXIdentifier[17,18] name="b"
              name: JSXIdentifier[19,20] name="c"
```

## prints {"mode":"beautify"}: code

```
const calls = <a b:c />;
```

## prints {"mode":"minify"}: code

```
const calls=<a b:c/>;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
import { jsx as _jsx } from "react/jsx-runtime";
const calls = /*#__PURE__*/_jsx("a", { "b:c": true });
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
const calls=/*#__PURE__*/React.createElement("a",{"b:c":true});
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
import{jsxDEV as _jsxDEV}from"react/jsx-dev-runtime";const calls=/*#__PURE__*/_jsxDEV("a",{"b:c":true},void 0,false);
```
