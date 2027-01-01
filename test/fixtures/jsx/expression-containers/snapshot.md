## parses: tree

```
Program[0,193] sourceType="module"
  body[0]: VariableDeclaration[0,57] kind="const"
    declarations: VariableDeclarator[6,56]
      id: Identifier[6,11] name="empty"
      init: JSXElement[14,56]
        openingElement: JSXOpeningElement[14,17]
          name: JSXIdentifier[15,16] name="a"
        children[0]: JSXExpressionContainer[17,19]
          expression: JSXEmptyExpression[18,18]
        children[1]: JSXExpressionContainer[19,22]
          expression: JSXEmptyExpression[20,21]
        children[2]: JSXExpressionContainer[22,37]
          expression: JSXEmptyExpression[23,36]
        children[3]: JSXExpressionContainer[37,52]
          expression: JSXEmptyExpression[38,51]
        closingElement: JSXClosingElement[52,56]
          name: JSXIdentifier[54,55] name="a"
  body[1]: VariableDeclaration[58,127] kind="const"
    declarations: VariableDeclarator[64,126]
      id: Identifier[64,75] name="expressions"
      init: JSXElement[78,126]
        openingElement: JSXOpeningElement[78,81]
          name: JSXIdentifier[79,80] name="a"
        children[0]: JSXExpressionContainer[81,84]
          expression: Identifier[82,83] name="b"
        children[1]: JSXExpressionContainer[84,90]
          expression: SequenceExpression[85,89]
            expressions[0]: Identifier[85,86] name="c"
            expressions[1]: Identifier[88,89] name="d"
        children[2]: JSXExpressionContainer[90,98]
          expression: SequenceExpression[92,96]
            expressions[0]: Identifier[92,93] name="e"
            expressions[1]: Identifier[95,96] name="f"
        children[3]: JSXExpressionContainer[98,103]
          expression: Literal[99,102] value="}" raw="\"}\""
        children[4]: JSXExpressionContainer[103,122]
          expression: TemplateLiteral[104,121]
            quasis[0]: TemplateElement[105,105] value={"raw":"","cooked":""}
            quasis[1]: TemplateElement[120,120] value={"raw":"","cooked":""} tail
            expressions: JSXElement[107,119]
              openingElement: JSXOpeningElement[107,110]
                name: JSXIdentifier[108,109] name="g"
              children: JSXExpressionContainer[110,115]
                expression: TemplateLiteral[111,114]
                  quasis: TemplateElement[112,113] value={"raw":"h","cooked":"h"} tail
              closingElement: JSXClosingElement[115,119]
                name: JSXIdentifier[117,118] name="g"
        closingElement: JSXClosingElement[122,126]
          name: JSXIdentifier[124,125] name="a"
  body[2]: VariableDeclaration[128,192] kind="const"
    declarations: VariableDeclarator[134,191]
      id: Identifier[134,141] name="objects"
      init: JSXElement[144,191]
        openingElement: JSXOpeningElement[144,147]
          name: JSXIdentifier[145,146] name="a"
        children[0]: JSXExpressionContainer[147,158]
          expression: ObjectExpression[148,157]
            properties: Property[150,155] kind="init"
              key: Identifier[150,151] name="b"
              value: ObjectExpression[153,155]
        children[1]: JSXExpressionContainer[158,187]
          expression: FunctionExpression[159,186]
            body: BlockStatement[171,186]
              body: ReturnStatement[173,184]
                argument: Literal[180,183] raw="/}/"
        closingElement: JSXClosingElement[187,191]
          name: JSXIdentifier[189,190] name="a"
```

## prints {"mode":"beautify"}: code

```
const empty = (
  <a>
    {}
    {}
    {}
    {}
  </a>
);
const expressions = (
  <a>
    {b}
    {(c, d)}
    {(e, f)}
    {"}"}
    {`${<g>{`h`}</g>}`}
  </a>
);
const objects = (
  <a>
    {{ b: {} }}
    {function () {
      return /}/;
    }}
  </a>
);
```

## prints {"mode":"minify"}: code

```
const empty=<a>{}{}{}{}</a>;const expressions=<a>{b}{(c,d)}{(e,f)}{"}"}{`${<g>{`h`}</g>}`}</a>;const objects=<a>{{b:{}}}{function(){return/}/}}</a>;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const empty = /*#__PURE__*/_jsx("a", {});
const expressions =
  /*#__PURE__*/_jsxs("a", {
    children: [
      b,
      (c, d),
      (e, f),
      "}",
      `${/*#__PURE__*/_jsx("g", { children: `h` })}`
    ],
  });
const objects =
  /*#__PURE__*/_jsxs("a", {
    children: [
      { b: {} },
      function () {
        return /}/;
      }
    ],
  });
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
const empty=/*#__PURE__*/React.createElement("a",null);const expressions=/*#__PURE__*/React.createElement("a",null,b,(c,d),(e,f),"}",`${/*#__PURE__*/React.createElement("g",null,`h`)}`);const objects=/*#__PURE__*/React.createElement("a",null,{b:{}},function(){return/}/});
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
import{jsxDEV as _jsxDEV}from"react/jsx-dev-runtime";const empty=/*#__PURE__*/_jsxDEV("a",{},void 0,false);const expressions=/*#__PURE__*/_jsxDEV("a",{children:[b,(c,d),(e,f),"}",`${/*#__PURE__*/_jsxDEV("g",{children:`h`},void 0,false)}`]},void 0,true);const objects=/*#__PURE__*/_jsxDEV("a",{children:[{b:{}},function(){return/}/}]},void 0,true);
```
