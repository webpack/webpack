## parses: tree

```
Program[0,162] sourceType="module"
  body[0]: VariableDeclaration[0,50] kind="const"
    declarations: VariableDeclarator[6,49]
      id: Identifier[6,12] name="arrows"
      init: ConditionalExpression[15,49]
        test: Identifier[15,16] name="a"
        consequent: ArrowFunctionExpression[19,34] expression
          params: Identifier[20,21] name="b"
          body: JSXElement[26,34]
            openingElement: JSXOpeningElement[26,29]
              name: JSXIdentifier[27,28] name="c"
            children: JSXText[29,30] value=":" raw=":"
            closingElement: JSXClosingElement[30,34]
              name: JSXIdentifier[32,33] name="c"
        alternate: ArrowFunctionExpression[37,49] expression
          params: Identifier[38,39] name="d"
          body: JSXElement[44,49]
            openingElement: JSXOpeningElement[44,49] selfClosing
              name: JSXIdentifier[45,46] name="e"
  body[1]: VariableDeclaration[51,95] kind="const"
    declarations: VariableDeclarator[57,94]
      id: Identifier[57,64] name="grouped"
      init: ConditionalExpression[67,94]
        test: Identifier[67,68] name="a"
        consequent: JSXElement[72,80]
          openingElement: JSXOpeningElement[72,75]
            name: JSXIdentifier[73,74] name="b"
          children: JSXText[75,76] value=")" raw=")"
          closingElement: JSXClosingElement[76,80]
            name: JSXIdentifier[78,79] name="b"
        alternate: JSXElement[85,93]
          openingElement: JSXOpeningElement[85,88]
            name: JSXIdentifier[86,87] name="c"
          children: JSXText[88,89] value="(" raw="("
          closingElement: JSXClosingElement[89,93]
            name: JSXIdentifier[91,92] name="c"
  body[2]: VariableDeclaration[96,161] kind="const"
    declarations: VariableDeclarator[102,160]
      id: Identifier[102,108] name="nested"
      init: JSXElement[111,160]
        openingElement: JSXOpeningElement[111,114]
          name: JSXIdentifier[112,113] name="a"
        children: JSXExpressionContainer[114,156]
          expression: ConditionalExpression[115,155]
            test: Identifier[115,116] name="b"
            consequent: ArrowFunctionExpression[119,131] expression
              params: Identifier[120,121] name="c"
              body: JSXElement[126,131]
                openingElement: JSXOpeningElement[126,131] selfClosing
                  name: JSXIdentifier[127,128] name="d"
            alternate: JSXElement[134,155]
              openingElement: JSXOpeningElement[134,155] selfClosing
                name: JSXIdentifier[135,136] name="e"
                attributes: JSXAttribute[137,152]
                  name: JSXIdentifier[137,138] name="f"
                  value: JSXExpressionContainer[139,152]
                    expression: ConditionalExpression[140,151]
                      test: Identifier[140,141] name="g"
                      consequent: Identifier[145,146] name="h"
                      alternate: Identifier[150,151] name="i"
        closingElement: JSXClosingElement[156,160]
          name: JSXIdentifier[158,159] name="a"
```

## prints {"mode":"beautify"}: code

```
const arrows = a ? (b) => <c>:</c> : (d) => <e />;
const grouped = a ? <b>)</b> : <c>(</c>;
const nested = <a>{b ? (c) => <d /> : <e f={g ? h : i} />}</a>;
```

## prints {"mode":"minify"}: code

```
const arrows=a?b=><c>:</c>:d=><e/>;const grouped=a?<b>)</b>:<c>(</c>;const nested=<a>{b?c=><d/>:<e f={g?h:i}/>}</a>;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
import { jsx as _jsx } from "react/jsx-runtime";
const arrows =
  a ? (b) => /*#__PURE__*/_jsx("c", { children: ":" }) : (
    d
  ) => /*#__PURE__*/_jsx("e", {});
const grouped =
  a ? /*#__PURE__*/_jsx("b", { children: ")" }) : /*#__PURE__*/_jsx("c", {
    children: "(",
  });
const nested =
  /*#__PURE__*/_jsx("a", {
    children: b ? (c) => /*#__PURE__*/_jsx("d", {}) : /*#__PURE__*/_jsx("e", {
      f: g ? h : i,
    }),
  });
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
const arrows=a?b=>/*#__PURE__*/React.createElement("c",null,":"):d=>/*#__PURE__*/React.createElement("e",null);const grouped=a?/*#__PURE__*/React.createElement("b",null,")"):/*#__PURE__*/React.createElement("c",null,"(");const nested=/*#__PURE__*/React.createElement("a",null,b?c=>/*#__PURE__*/React.createElement("d",null):/*#__PURE__*/React.createElement("e",{f:g?h:i}));
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
import{jsxDEV as _jsxDEV}from"react/jsx-dev-runtime";const arrows=a?b=>/*#__PURE__*/_jsxDEV("c",{children:":"},void 0,false):d=>/*#__PURE__*/_jsxDEV("e",{},void 0,false);const grouped=a?/*#__PURE__*/_jsxDEV("b",{children:")"},void 0,false):/*#__PURE__*/_jsxDEV("c",{children:"("},void 0,false);const nested=/*#__PURE__*/_jsxDEV("a",{children:b?c=>/*#__PURE__*/_jsxDEV("d",{},void 0,false):/*#__PURE__*/_jsxDEV("e",{f:g?h:i},void 0,false)},void 0,false);
```
