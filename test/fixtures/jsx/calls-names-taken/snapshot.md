## parses: tree

```
Program[0,192] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use client"
    expression: Literal[0,12] value="use client" raw="\"use client\""
  body[1]: ExpressionStatement[14,27] directive="use strict"
    expression: Literal[14,26] value="use strict" raw="\"use strict\""
  body[2]: ImportDeclaration[28,64]
    specifiers: ImportSpecifier[37,48]
      imported: Identifier[37,40] name="jsx"
      local: Identifier[44,48] name="_jsx"
    source: Literal[56,63] value="other" raw="\"other\""
  body[3]: VariableDeclaration[65,87] kind="const"
    declarations: VariableDeclarator[71,86]
      id: Identifier[71,76] name="_jsxs"
      init: CallExpression[79,86]
        callee: Identifier[79,83] name="_jsx"
        arguments: Literal[84,85] value=1 raw="1"
  body[4]: ExportNamedDeclaration[88,105]
    specifiers: ExportSpecifier[97,102]
      local: Identifier[97,102] name="_jsxs"
      exported: Identifier[97,102] name="_jsxs"
  body[5]: ImportDeclaration[106,139]
    specifiers: ImportDefaultSpecifier[113,123]
      local: Identifier[113,123] name="_Fragment2"
    source: Literal[129,138] value="another" raw="\"another\""
  body[6]: ExportDefaultDeclaration[140,191]
    declaration: JSXFragment[155,190]
      openingFragment: JSXOpeningFragment[155,157]
      children[0]: JSXElement[157,162]
        openingElement: JSXOpeningElement[157,162] selfClosing
          name: JSXIdentifier[158,159] name="a"
      children[1]: JSXElement[162,175]
        openingElement: JSXOpeningElement[162,175] selfClosing
          name: JSXIdentifier[163,172] name="_Fragment"
      children[2]: JSXExpressionContainer[175,187]
        expression: Identifier[176,186] name="_Fragment2"
      closingFragment: JSXClosingFragment[187,190]
```

## prints {"mode":"beautify"}: code

```
"use client";
"use strict";
import { jsx as _jsx } from "other";
const _jsxs = _jsx(1);
export { _jsxs };
import _Fragment2 from "another";
export default (
  <>
    <a />
    <_Fragment />
    {_Fragment2}
  </>
);
```

## prints {"mode":"minify"}: code

```
"use client";"use strict";import{jsx as _jsx}from"other";const _jsxs=_jsx(1);export{_jsxs};import _Fragment2 from"another";export default<><a/><_Fragment/>{_Fragment2}</>;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
"use client";
"use strict";
import { jsx as _jsx } from "other";
const _jsxs = _jsx(1);
export { _jsxs };
import _Fragment2 from "another";
import {
  jsx as _jsx2,
  Fragment as _Fragment3,
  jsxs as _jsxs2
} from "react/jsx-runtime";
export default /*#__PURE__*/_jsxs2(_Fragment3, {
  children: [
    /*#__PURE__*/_jsx2("a", {}),
    /*#__PURE__*/_jsx2(_Fragment, {}),
    _Fragment2
  ],
});
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
"use client";"use strict";import{jsx as _jsx}from"other";const _jsxs=_jsx(1);export{_jsxs};import _Fragment2 from"another";export default/*#__PURE__*/React.createElement(React.Fragment,null,/*#__PURE__*/React.createElement("a",null),/*#__PURE__*/React.createElement(_Fragment,null),_Fragment2);
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
"use client";"use strict";import{jsx as _jsx}from"other";const _jsxs=_jsx(1);export{_jsxs};import _Fragment2 from"another";import{jsxDEV as _jsxDEV,Fragment as _Fragment3}from"react/jsx-dev-runtime";export default/*#__PURE__*/_jsxDEV(_Fragment3,{children:[/*#__PURE__*/_jsxDEV("a",{},void 0,false),/*#__PURE__*/_jsxDEV(_Fragment,{},void 0,false),_Fragment2]},void 0,true);
```
