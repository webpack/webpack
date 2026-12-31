## parses: tree

```
Program[0,94] sourceType="module"
  body[0]: VariableDeclaration[0,45] kind="const"
    declarations: VariableDeclarator[6,44]
      id: Identifier[6,15] name="shorthand"
      init: JSXElement[18,44]
        openingElement: JSXOpeningElement[18,44] selfClosing
          name: JSXIdentifier[19,20] name="a"
          attributes[0]: JSXSpreadAttribute[21,39]
            argument: ObjectExpression[25,38]
              properties: Property[27,36] shorthand kind="init"
                key: Identifier[27,36] name="__proto__"
                value: Identifier[27,36] name="__proto__"
          attributes[1]: JSXAttribute[40,41]
            name: JSXIdentifier[40,41] name="b"
  body[1]: VariableDeclaration[46,93] kind="const"
    declarations: VariableDeclarator[52,92]
      id: Identifier[52,58] name="method"
      init: JSXElement[61,92]
        openingElement: JSXOpeningElement[61,92] selfClosing
          name: JSXIdentifier[62,63] name="a"
          attributes[0]: JSXSpreadAttribute[64,87]
            argument: ObjectExpression[68,86]
              properties: Property[70,84] method kind="init"
                key: Identifier[70,79] name="__proto__"
                value: FunctionExpression[79,84]
                  body: BlockStatement[82,84]
          attributes[1]: JSXAttribute[88,89]
            name: JSXIdentifier[88,89] name="b"
```

## prints {"mode":"beautify"}: code

```
const shorthand = <a {...{ ["__proto__"]: __proto__ }} b />;
const method = <a {...{ __proto__() {} }} b />;
```

## prints {"mode":"minify"}: code

```
const shorthand=<a{...{["__proto__"]:__proto__}}b/>;const method=<a{...{__proto__(){}}}b/>;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
import { jsx as _jsx } from "react/jsx-runtime";
const shorthand = /*#__PURE__*/_jsx("a", { ["__proto__"]: __proto__, b: true });
const method = /*#__PURE__*/_jsx("a", { __proto__() {}, b: true });
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
const shorthand=/*#__PURE__*/React.createElement("a",{["__proto__"]:__proto__,b:true});const method=/*#__PURE__*/React.createElement("a",{__proto__(){},b:true});
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
import{jsxDEV as _jsxDEV}from"react/jsx-dev-runtime";const shorthand=/*#__PURE__*/_jsxDEV("a",{["__proto__"]:__proto__,b:true},void 0,false);const method=/*#__PURE__*/_jsxDEV("a",{__proto__(){},b:true},void 0,false);
```
