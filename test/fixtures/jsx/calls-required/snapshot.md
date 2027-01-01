## parses: tree

```
Program[0,96] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: VariableDeclaration[14,40] kind="const"
    declarations: VariableDeclarator[20,39]
      id: Identifier[20,31] name="_jsxRuntime"
      init: JSXElement[34,39]
        openingElement: JSXOpeningElement[34,39] selfClosing
          name: JSXIdentifier[35,36] name="a"
  body[2]: VariableDeclaration[41,95] kind="const"
    declarations: VariableDeclarator[47,94]
      id: Identifier[47,52] name="calls"
      init: ArrayExpression[55,94]
        elements[0]: JSXElement[56,61]
          openingElement: JSXOpeningElement[56,61] selfClosing
            name: JSXIdentifier[57,58] name="b"
        elements[1]: JSXElement[63,93]
          openingElement: JSXOpeningElement[63,93] selfClosing
            name: JSXIdentifier[64,65] name="c"
            attributes[0]: JSXSpreadAttribute[66,82]
              argument: Identifier[70,81] name="_jsxRuntime"
            attributes[1]: JSXAttribute[83,90]
              name: JSXIdentifier[83,86] name="key"
              value: Literal[87,90] value="d" raw="\"d\""
```

## prints {"mode":"beautify"}: code

```
"use strict";
const _jsxRuntime = <a />;
const calls = [<b />, <c {..._jsxRuntime} key="d" />];
```

## prints {"mode":"minify"}: code

```
"use strict";const _jsxRuntime=<a/>;const calls=[<b/>,<c{..._jsxRuntime}key="d"/>];
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
"use strict";
import { jsx as _jsx } from "react/jsx-runtime";
import { createElement as _createElement } from "react";
const _jsxRuntime = /*#__PURE__*/_jsx("a", {});
const calls = [
  /*#__PURE__*/_jsx("b", {}),
  /*#__PURE__*/_createElement("c", { ..._jsxRuntime, key: "d" })
];
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
"use strict";const _jsxRuntime=/*#__PURE__*/React.createElement("a",null);const calls=[/*#__PURE__*/React.createElement("b",null),/*#__PURE__*/React.createElement("c",{..._jsxRuntime,key:"d"})];
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
"use strict";import{jsxDEV as _jsxDEV}from"react/jsx-dev-runtime";import{createElement as _createElement}from"react";const _jsxRuntime=/*#__PURE__*/_jsxDEV("a",{},void 0,false);const calls=[/*#__PURE__*/_jsxDEV("b",{},void 0,false),/*#__PURE__*/_createElement("c",{..._jsxRuntime,key:"d"})];
```
