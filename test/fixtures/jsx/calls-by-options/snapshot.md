## parses: tree

```
Program[0,39] sourceType="module"
  body: VariableDeclaration[0,38] kind="const"
    declarations: VariableDeclarator[6,37]
      id: Identifier[6,11] name="calls"
      init: JSXElement[14,37]
        openingElement: JSXOpeningElement[14,25]
          name: JSXIdentifier[15,16] name="A"
          attributes: JSXAttribute[17,24]
            name: JSXIdentifier[17,20] name="key"
            value: Literal[21,24] value="b" raw="\"b\""
        children[0]: JSXExpressionContainer[25,28]
          expression: Identifier[26,27] name="c"
        children[1]: JSXFragment[28,33]
          openingFragment: JSXOpeningFragment[28,30]
          closingFragment: JSXClosingFragment[30,33]
        closingElement: JSXClosingElement[33,37]
          name: JSXIdentifier[35,36] name="A"
```

## prints {"mode":"beautify"}: code

```
const calls = (
  <A key="b">
    {c}
    <></>
  </A>
);
```

## prints {"mode":"minify"}: code

```
const calls=<A key="b">{c}<></></A>;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
import {
  Fragment as _Fragment,
  jsx as _jsx,
  jsxs as _jsxs
} from "react/jsx-runtime";
const calls =
  /*#__PURE__*/_jsxs(
    A,
    { children: [c, /*#__PURE__*/_jsx(_Fragment, {})] },
    "b"
  );
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
const calls=/*#__PURE__*/React.createElement(A,{key:"b"},c,/*#__PURE__*/React.createElement(React.Fragment,null));
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
import{Fragment as _Fragment,jsxDEV as _jsxDEV}from"react/jsx-dev-runtime";const calls=/*#__PURE__*/_jsxDEV(A,{children:[c,/*#__PURE__*/_jsxDEV(_Fragment,{},void 0,false)]},"b",true);
```
