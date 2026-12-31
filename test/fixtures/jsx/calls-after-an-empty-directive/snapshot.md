## parses: tree

```
Program[0,39] sourceType="module"
  body[0]: ExpressionStatement[0,3] directive=""
    expression: Literal[0,2] raw="\"\""
  body[1]: ExpressionStatement[4,17] directive="use strict"
    expression: Literal[4,16] value="use strict" raw="\"use strict\""
  body[2]: VariableDeclaration[18,38] kind="const"
    declarations: VariableDeclarator[24,37]
      id: Identifier[24,29] name="calls"
      init: JSXElement[32,37]
        openingElement: JSXOpeningElement[32,37] selfClosing
          name: JSXIdentifier[33,34] name="a"
```

## prints {"mode":"beautify"}: code

```
"";
"use strict";
const calls = <a />;
```

## prints {"mode":"minify"}: code

```
"";"use strict";const calls=<a/>;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
"";
"use strict";
import { jsx as _jsx } from "react/jsx-runtime";
const calls = /*#__PURE__*/_jsx("a", {});
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
"";"use strict";const calls=/*#__PURE__*/React.createElement("a",null);
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
"";"use strict";import{jsxDEV as _jsxDEV}from"react/jsx-dev-runtime";const calls=/*#__PURE__*/_jsxDEV("a",{},void 0,false);
```
