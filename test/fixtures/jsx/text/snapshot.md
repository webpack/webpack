## parses: tree

```
Program[0,204] sourceType="module"
  body[0]: VariableDeclaration[0,49] kind="const"
    declarations: VariableDeclarator[6,48]
      id: Identifier[6,12] name="quotes"
      init: JSXElement[15,48]
        openingElement: JSXOpeningElement[15,18]
          name: JSXIdentifier[16,17] name="p"
        children: JSXText[18,44] value="it's \"quoted\" and `ticked`" raw="it's \"quoted\" and `ticked`"
        closingElement: JSXClosingElement[44,48]
          name: JSXIdentifier[46,47] name="p"
  body[1]: VariableDeclaration[50,134] kind="const"
    declarations: VariableDeclarator[56,133]
      id: Identifier[56,65] name="operators"
      init: JSXElement[68,133]
        openingElement: JSXOpeningElement[68,71]
          name: JSXIdentifier[69,70] name="p"
        children: JSXText[71,129] value="a / b /* no comment */ // nor this one\n\t(still text] = + ;" raw="a / b /* no comment */ // nor this one\n\t(still text] = + ;"
        closingElement: JSXClosingElement[129,133]
          name: JSXIdentifier[131,132] name="p"
  body[2]: VariableDeclaration[135,159] kind="const"
    declarations: VariableDeclarator[141,158]
      id: Identifier[141,146] name="blank"
      init: JSXElement[149,158]
        openingElement: JSXOpeningElement[149,152]
          name: JSXIdentifier[150,151] name="p"
        children: JSXText[152,154] value="\n\n" raw="\n\n"
        closingElement: JSXClosingElement[154,158]
          name: JSXIdentifier[156,157] name="p"
  body[3]: VariableDeclaration[160,203] kind="const"
    declarations: VariableDeclarator[166,202]
      id: Identifier[166,171] name="mixed"
      init: JSXElement[174,202]
        openingElement: JSXOpeningElement[174,177]
          name: JSXIdentifier[175,176] name="p"
        children[0]: JSXText[177,181] value="one " raw="one "
        children[1]: JSXExpressionContainer[181,186]
          expression: Identifier[182,185] name="two"
        children[2]: JSXText[186,192] value=" three" raw=" three"
        children[3]: JSXExpressionContainer[192,198]
          expression: Identifier[193,197] name="four"
        closingElement: JSXClosingElement[198,202]
          name: JSXIdentifier[200,201] name="p"
```

## prints {"mode":"beautify"}: code

```
const quotes = <p>it's "quoted" and `ticked`</p>;
const operators = (
  <p>a / b /* no comment */ // nor this one (still text] = + ;</p>
);
const blank = <p></p>;
const mixed = (
  <p>
    one {two} three{four}
  </p>
);
```

## prints {"mode":"minify"}: code

```
const quotes=<p>it's "quoted" and `ticked`</p>;const operators=<p>a / b /* no comment */ // nor this one (still text] = + ;</p>;const blank=<p></p>;const mixed=<p>one {two} three{four}</p>;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const quotes =
  /*#__PURE__*/_jsx("p", { children: 'it\'s "quoted" and `ticked`' });
const operators =
  /*#__PURE__*/_jsx("p", {
    children: "a / b /* no comment */ // nor this one (still text] = + ;",
  });
const blank = /*#__PURE__*/_jsx("p", {});
const mixed =
  /*#__PURE__*/_jsxs("p", { children: ["one ", two, " three", four] });
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
const quotes=/*#__PURE__*/React.createElement("p",null,'it\'s "quoted" and `ticked`');const operators=/*#__PURE__*/React.createElement("p",null,"a / b /* no comment */ // nor this one (still text] = + ;");const blank=/*#__PURE__*/React.createElement("p",null);const mixed=/*#__PURE__*/React.createElement("p",null,"one ",two," three",four);
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
import{jsxDEV as _jsxDEV}from"react/jsx-dev-runtime";const quotes=/*#__PURE__*/_jsxDEV("p",{children:'it\'s "quoted" and `ticked`'},void 0,false);const operators=/*#__PURE__*/_jsxDEV("p",{children:"a / b /* no comment */ // nor this one (still text] = + ;"},void 0,false);const blank=/*#__PURE__*/_jsxDEV("p",{},void 0,false);const mixed=/*#__PURE__*/_jsxDEV("p",{children:["one ",two," three",four]},void 0,true);
```
