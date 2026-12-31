## parses: tree

```
Program[0,169] sourceType="module"
  body[0]: VariableDeclaration[0,22] kind="const"
    declarations: VariableDeclarator[6,21]
      id: Identifier[6,11] name="empty"
      init: JSXElement[14,21]
        openingElement: JSXOpeningElement[14,17]
          name: JSXIdentifier[15,16] name="a"
        closingElement: JSXClosingElement[17,21]
          name: JSXIdentifier[19,20] name="a"
  body[1]: VariableDeclaration[23,44] kind="const"
    declarations: VariableDeclarator[29,43]
      id: Identifier[29,35] name="closed"
      init: JSXElement[38,43]
        openingElement: JSXOpeningElement[38,43] selfClosing
          name: JSXIdentifier[39,40] name="a"
  body[2]: VariableDeclaration[45,73] kind="const"
    declarations: VariableDeclarator[51,72]
      id: Identifier[51,57] name="spaced"
      init: JSXElement[60,72]
        openingElement: JSXOpeningElement[60,65]
          name: JSXIdentifier[62,63] name="a"
        children: JSXText[65,66] value="b" raw="b"
        closingElement: JSXClosingElement[66,72]
          name: JSXIdentifier[69,70] name="a"
  body[3]: VariableDeclaration[74,160] kind="const"
    declarations: VariableDeclarator[80,159]
      id: Identifier[80,86] name="nested"
      init: JSXElement[92,157]
        openingElement: JSXOpeningElement[92,96]
          name: JSXIdentifier[93,95] name="ul"
        children[0]: JSXText[96,99] value="\n\t\t" raw="\n\t\t"
        children[1]: JSXElement[99,111]
          openingElement: JSXOpeningElement[99,103]
            name: JSXIdentifier[100,102] name="li"
          children: JSXText[103,106] value="one" raw="one"
          closingElement: JSXClosingElement[106,111]
            name: JSXIdentifier[108,110] name="li"
        children[2]: JSXText[111,114] value="\n\t\t" raw="\n\t\t"
        children[3]: JSXElement[114,150]
          openingElement: JSXOpeningElement[114,118]
            name: JSXIdentifier[115,117] name="li"
          children[0]: JSXElement[118,128]
            openingElement: JSXOpeningElement[118,121]
              name: JSXIdentifier[119,120] name="b"
            children: JSXText[121,124] value="two" raw="two"
            closingElement: JSXClosingElement[124,128]
              name: JSXIdentifier[126,127] name="b"
          children[1]: JSXText[128,133] value=" and " raw=" and "
          children[2]: JSXElement[133,145]
            openingElement: JSXOpeningElement[133,136]
              name: JSXIdentifier[134,135] name="i"
            children: JSXText[136,141] value="three" raw="three"
            closingElement: JSXClosingElement[141,145]
              name: JSXIdentifier[143,144] name="i"
          closingElement: JSXClosingElement[145,150]
            name: JSXIdentifier[147,149] name="li"
        children[4]: JSXText[150,152] value="\n\t" raw="\n\t"
        closingElement: JSXClosingElement[152,157]
          name: JSXIdentifier[154,156] name="ul"
  body[4]: ExpressionStatement[161,168]
    expression: JSXElement[161,167]
      openingElement: JSXOpeningElement[161,167] selfClosing
        name: JSXIdentifier[162,163] name="a"
```

## prints {"mode":"beautify"}: code

```
const empty = <a></a>;
const closed = <a />;
const spaced = <a>b</a>;
const nested = (
  <ul>
    <li>one</li>
    <li>
      <b>two</b> and <i>three</i>
    </li>
  </ul>
);
<a />;
```

## prints {"mode":"minify"}: code

```
const empty=<a></a>;const closed=<a/>;const spaced=<a>b</a>;const nested=<ul><li>one</li><li><b>two</b> and <i>three</i></li></ul>;<a/>;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const empty = /*#__PURE__*/_jsx("a", {});
const closed = /*#__PURE__*/_jsx("a", {});
const spaced = /*#__PURE__*/_jsx("a", { children: "b" });
const nested =
  /*#__PURE__*/_jsxs("ul", {
    children: [
      /*#__PURE__*/_jsx("li", { children: "one" }),
      /*#__PURE__*/_jsxs("li", {
        children: [
          /*#__PURE__*/_jsx("b", { children: "two" }),
          " and ",
          /*#__PURE__*/_jsx("i", { children: "three" })
        ],
      })
    ],
  });
/*#__PURE__*/_jsx("a", {});
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
const empty=/*#__PURE__*/React.createElement("a",null);const closed=/*#__PURE__*/React.createElement("a",null);const spaced=/*#__PURE__*/React.createElement("a",null,"b");const nested=/*#__PURE__*/React.createElement("ul",null,/*#__PURE__*/React.createElement("li",null,"one"),/*#__PURE__*/React.createElement("li",null,/*#__PURE__*/React.createElement("b",null,"two")," and ",/*#__PURE__*/React.createElement("i",null,"three")));/*#__PURE__*/React.createElement("a",null);
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
import{jsxDEV as _jsxDEV}from"react/jsx-dev-runtime";const empty=/*#__PURE__*/_jsxDEV("a",{},void 0,false);const closed=/*#__PURE__*/_jsxDEV("a",{},void 0,false);const spaced=/*#__PURE__*/_jsxDEV("a",{children:"b"},void 0,false);const nested=/*#__PURE__*/_jsxDEV("ul",{children:[/*#__PURE__*/_jsxDEV("li",{children:"one"},void 0,false),/*#__PURE__*/_jsxDEV("li",{children:[/*#__PURE__*/_jsxDEV("b",{children:"two"},void 0,false)," and ",/*#__PURE__*/_jsxDEV("i",{children:"three"},void 0,false)]},void 0,true)]},void 0,true);/*#__PURE__*/_jsxDEV("a",{},void 0,false);
```
