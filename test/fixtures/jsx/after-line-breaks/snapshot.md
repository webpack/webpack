## parses: tree

```
Program[0,92] sourceType="module"
  body[0]: FunctionDeclaration[0,34]
    id: Identifier[9,14] name="first"
    body: BlockStatement[17,34]
      body[0]: VariableDeclaration[20,25] kind="let"
        declarations: VariableDeclarator[24,25]
          id: Identifier[24,25] name="a"
      body[1]: ExpressionStatement[27,32]
        expression: JSXElement[27,32]
          openingElement: JSXOpeningElement[27,32] selfClosing
            name: JSXIdentifier[28,29] name="b"
  body[1]: VariableDeclaration[35,55] kind="const"
    declarations: VariableDeclarator[41,55]
      id: Identifier[41,47] name="second"
      init: JSXElement[50,55]
        openingElement: JSXOpeningElement[50,55] selfClosing
          name: JSXIdentifier[51,52] name="a"
  body[2]: VariableDeclaration[56,75] kind="const"
    declarations: VariableDeclarator[62,75]
      id: Identifier[62,67] name="third"
      init: JSXElement[70,75]
        openingElement: JSXOpeningElement[70,75] selfClosing
          name: JSXIdentifier[71,72] name="b"
  body[3]: BlockStatement[76,85]
    body: ExpressionStatement[78,83]
      expression: Identifier[78,83] name="third"
  body[4]: ExpressionStatement[86,91]
    expression: JSXElement[86,91]
      openingElement: JSXOpeningElement[86,91] selfClosing
        name: JSXIdentifier[87,88] name="c"
```

## prints {"mode":"beautify"}: code

```
function first() {
  let a;
  <b />;
}
const second = <a />;
const third = <b />;
{
  third;
}
<c />;
```

## prints {"mode":"minify"}: code

```
function first(){let a;<b/>}const second=<a/>;const third=<b/>;{third}<c/>;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
import { jsx as _jsx } from "react/jsx-runtime";
function first() {
  let a;
  /*#__PURE__*/_jsx("b", {});
}
const second = /*#__PURE__*/_jsx("a", {});
const third = /*#__PURE__*/_jsx("b", {});
{
  third;
}
/*#__PURE__*/_jsx("c", {});
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
function first(){let a;/*#__PURE__*/React.createElement("b",null)}const second=/*#__PURE__*/React.createElement("a",null);const third=/*#__PURE__*/React.createElement("b",null);{third}/*#__PURE__*/React.createElement("c",null);
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
import{jsxDEV as _jsxDEV}from"react/jsx-dev-runtime";function first(){let a;/*#__PURE__*/_jsxDEV("b",{},void 0,false)}const second=/*#__PURE__*/_jsxDEV("a",{},void 0,false);const third=/*#__PURE__*/_jsxDEV("b",{},void 0,false);{third}/*#__PURE__*/_jsxDEV("c",{},void 0,false);
```
