## parses: tree

```
Program[0,254] sourceType="module"
  body[0]: VariableDeclaration[0,30] kind="const"
    declarations: VariableDeclarator[6,29]
      id: Identifier[6,13] name="divided"
      init: BinaryExpression[16,29] operator="/"
        left: BinaryExpression[16,25] operator="/"
          left: JSXElement[16,21]
            openingElement: JSXOpeningElement[16,21] selfClosing
              name: JSXIdentifier[17,18] name="a"
          right: Literal[24,25] value=2 raw="2"
        right: Literal[28,29] value=3 raw="3"
  body[1]: VariableDeclaration[31,50] kind="const"
    declarations: VariableDeclarator[37,49]
      id: Identifier[37,41] name="less"
      init: BinaryExpression[44,49] operator="<"
        left: Identifier[44,45] name="a"
        right: Identifier[48,49] name="b"
  body[2]: VariableDeclaration[51,92] kind="const"
    declarations: VariableDeclarator[57,91]
      id: Identifier[57,64] name="chained"
      init: MemberExpression[67,91] computed
        object: CallExpression[67,88]
          callee: MemberExpression[67,81]
            object: JSXElement[67,75]
              openingElement: JSXOpeningElement[67,70]
                name: JSXIdentifier[68,69] name="a"
              children: JSXText[70,71] value="b" raw="b"
              closingElement: JSXClosingElement[71,75]
                name: JSXIdentifier[73,74] name="a"
            property: Identifier[76,81] name="props"
          arguments: JSXElement[82,87]
            openingElement: JSXOpeningElement[82,87] selfClosing
              name: JSXIdentifier[83,84] name="c"
        property: Identifier[89,90] name="d"
  body[3]: VariableDeclaration[93,132] kind="const"
    declarations: VariableDeclarator[99,131]
      id: Identifier[99,105] name="either"
      init: ConditionalExpression[108,131]
        test: Identifier[108,109] name="a"
        consequent: JSXElement[112,120]
          openingElement: JSXOpeningElement[112,115]
            name: JSXIdentifier[113,114] name="b"
          children: JSXText[115,116] value=":" raw=":"
          closingElement: JSXClosingElement[116,120]
            name: JSXIdentifier[118,119] name="b"
        alternate: JSXElement[123,131]
          openingElement: JSXOpeningElement[123,126]
            name: JSXIdentifier[124,125] name="c"
          children: JSXText[126,127] value="?" raw="?"
          closingElement: JSXClosingElement[127,131]
            name: JSXIdentifier[129,130] name="c"
  body[4]: VariableDeclaration[133,166] kind="const"
    declarations: VariableDeclarator[139,165]
      id: Identifier[139,143] name="both"
      init: LogicalExpression[146,165] operator="||"
        left: LogicalExpression[146,156] operator="&&"
          left: Identifier[146,147] name="a"
          right: JSXElement[151,156]
            openingElement: JSXOpeningElement[151,156] selfClosing
              name: JSXIdentifier[152,153] name="b"
        right: JSXElement[160,165]
          openingElement: JSXOpeningElement[160,165] selfClosing
            name: JSXIdentifier[161,162] name="c"
  body[5]: VariableDeclaration[167,208] kind="const"
    declarations: VariableDeclarator[173,207]
      id: Identifier[173,178] name="calls"
      init: CallExpression[181,207]
        callee: Identifier[181,182] name="f"
        arguments[0]: JSXElement[183,188]
          openingElement: JSXOpeningElement[183,188] selfClosing
            name: JSXIdentifier[184,185] name="a"
        arguments[1]: Literal[190,194] raw="/b/g"
        arguments[2]: JSXElement[196,206]
          openingElement: JSXOpeningElement[196,199]
            name: JSXIdentifier[197,198] name="c"
          children: JSXText[199,202] value="/d/" raw="/d/"
          closingElement: JSXClosingElement[202,206]
            name: JSXIdentifier[204,205] name="c"
  body[6]: VariableDeclaration[209,241] kind="const"
    declarations: VariableDeclarator[215,240]
      id: Identifier[215,224] name="templates"
      init: TemplateLiteral[227,240]
        quasis[0]: TemplateElement[228,228] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[239,239] value={"raw":"","cooked":""} tail
        expressions: JSXElement[230,238]
          openingElement: JSXOpeningElement[230,233]
            name: JSXIdentifier[231,232] name="a"
          children: JSXText[233,234] value="`" raw="`"
          closingElement: JSXClosingElement[234,238]
            name: JSXIdentifier[236,237] name="a"
  body[7]: ExpressionStatement[242,253]
    expression: BinaryExpression[242,252] operator="/"
      left: BinaryExpression[242,250] operator="/"
        left: JSXElement[242,247]
          openingElement: JSXOpeningElement[242,247] selfClosing
            name: JSXIdentifier[243,244] name="a"
        right: Identifier[249,250] name="b"
      right: Identifier[251,252] name="g"
```

## prints {"mode":"beautify"}: code

```
const divided = <a /> / 2 / 3;
const less = a < b;
const chained = (<a>b</a>).props(<c />)[d];
const either = a ? <b>:</b> : <c>?</c>;
const both = a && <b /> || <c />;
const calls = f(<a />, /b/g, <c>/d/</c>);
const templates = `${<a>`</a>}`;
<a /> / b / g;
```

## prints {"mode":"minify"}: code

```
const divided=<a/>/2/3;const less=a<b;const chained=(<a>b</a>).props(<c/>)[d];const either=a?<b>:</b>:<c>?</c>;const both=a&&<b/>||<c/>;const calls=f(<a/>,/b/g,<c>/d/</c>);const templates=`${<a>`</a>}`;<a/>/b/g;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
import { jsx as _jsx } from "react/jsx-runtime";
const divided = /*#__PURE__*/_jsx("a", {}) / 2 / 3;
const less = a < b;
const chained =
  (/*#__PURE__*/_jsx("a", { children: "b" })).props(/*#__PURE__*/_jsx("c", {}))[
    d
  ];
const either =
  a ? /*#__PURE__*/_jsx("b", { children: ":" }) : /*#__PURE__*/_jsx("c", {
    children: "?",
  });
const both = a && /*#__PURE__*/_jsx("b", {}) || /*#__PURE__*/_jsx("c", {});
const calls =
  f(
    /*#__PURE__*/_jsx("a", {}),
    /b/g,
    /*#__PURE__*/_jsx("c", { children: "/d/" })
  );
const templates = `${/*#__PURE__*/_jsx("a", { children: "`" })}`;
/*#__PURE__*/_jsx("a", {}) / b / g;
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
const divided=/*#__PURE__*/React.createElement("a",null)/2/3;const less=a<b;const chained=(/*#__PURE__*/React.createElement("a",null,"b")).props(/*#__PURE__*/React.createElement("c",null))[d];const either=a?/*#__PURE__*/React.createElement("b",null,":"):/*#__PURE__*/React.createElement("c",null,"?");const both=a&&/*#__PURE__*/React.createElement("b",null)||/*#__PURE__*/React.createElement("c",null);const calls=f(/*#__PURE__*/React.createElement("a",null),/b/g,/*#__PURE__*/React.createElement("c",null,"/d/"));const templates=`${/*#__PURE__*/React.createElement("a",null,"`")}`;/*#__PURE__*/React.createElement("a",null)/b/g;
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
import{jsxDEV as _jsxDEV}from"react/jsx-dev-runtime";const divided=/*#__PURE__*/_jsxDEV("a",{},void 0,false)/2/3;const less=a<b;const chained=(/*#__PURE__*/_jsxDEV("a",{children:"b"},void 0,false)).props(/*#__PURE__*/_jsxDEV("c",{},void 0,false))[d];const either=a?/*#__PURE__*/_jsxDEV("b",{children:":"},void 0,false):/*#__PURE__*/_jsxDEV("c",{children:"?"},void 0,false);const both=a&&/*#__PURE__*/_jsxDEV("b",{},void 0,false)||/*#__PURE__*/_jsxDEV("c",{},void 0,false);const calls=f(/*#__PURE__*/_jsxDEV("a",{},void 0,false),/b/g,/*#__PURE__*/_jsxDEV("c",{children:"/d/"},void 0,false));const templates=`${/*#__PURE__*/_jsxDEV("a",{children:"`"},void 0,false)}`;/*#__PURE__*/_jsxDEV("a",{},void 0,false)/b/g;
```
