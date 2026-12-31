## parses: tree

```
Program[0,130] sourceType="module"
  body[0]: VariableDeclaration[0,32] kind="const"
    declarations: VariableDeclarator[6,31]
      id: Identifier[6,15] name="attribute"
      init: JSXElement[18,31]
        openingElement: JSXOpeningElement[18,31] selfClosing
          name: JSXIdentifier[19,20] name="T"
          attributes: JSXAttribute[21,28]
            name: JSXIdentifier[21,28] name="extends"
  body[1]: VariableDeclaration[33,66] kind="const"
    declarations: VariableDeclarator[39,65]
      id: Identifier[39,45] name="valued"
      init: JSXElement[48,65]
        openingElement: JSXOpeningElement[48,65] selfClosing
          name: JSXIdentifier[49,50] name="T"
          attributes: JSXAttribute[51,62]
            name: JSXIdentifier[51,58] name="extends"
            value: Literal[59,62] value="a" raw="\"a\""
  body[2]: VariableDeclaration[67,99] kind="const"
    declarations: VariableDeclarator[73,98]
      id: Identifier[73,79] name="closed"
      init: JSXElement[82,98]
        openingElement: JSXOpeningElement[82,93]
          name: JSXIdentifier[83,84] name="T"
          attributes: JSXAttribute[85,92]
            name: JSXIdentifier[85,92] name="extends"
        children: JSXText[93,94] value="a" raw="a"
        closingElement: JSXClosingElement[94,98]
          name: JSXIdentifier[96,97] name="T"
  body[3]: VariableDeclaration[100,129] kind="const"
    declarations: VariableDeclarator[106,128]
      id: Identifier[106,114] name="constant"
      init: JSXElement[117,128]
        openingElement: JSXOpeningElement[117,128] selfClosing
          name: JSXIdentifier[118,123] name="const"
          attributes: JSXAttribute[124,125]
            name: JSXIdentifier[124,125] name="a"
```

## prints {"mode":"beautify"}: code

```
const attribute = <T extends />;
const valued = <T extends="a" />;
const closed = <T extends>a</T>;
const constant = <const a />;
```

## prints {"mode":"minify"}: code

```
const attribute=<T extends/>;const valued=<T extends="a"/>;const closed=<T extends>a</T>;const constant=<const a/>;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
import { jsx as _jsx } from "react/jsx-runtime";
const attribute = /*#__PURE__*/_jsx(T, { extends: true });
const valued = /*#__PURE__*/_jsx(T, { extends: "a" });
const closed = /*#__PURE__*/_jsx(T, { extends: true, children: "a" });
const constant = /*#__PURE__*/_jsx("const", { a: true });
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
const attribute=/*#__PURE__*/React.createElement(T,{extends:true});const valued=/*#__PURE__*/React.createElement(T,{extends:"a"});const closed=/*#__PURE__*/React.createElement(T,{extends:true},"a");const constant=/*#__PURE__*/React.createElement("const",{a:true});
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
import{jsxDEV as _jsxDEV}from"react/jsx-dev-runtime";const attribute=/*#__PURE__*/_jsxDEV(T,{extends:true},void 0,false);const valued=/*#__PURE__*/_jsxDEV(T,{extends:"a"},void 0,false);const closed=/*#__PURE__*/_jsxDEV(T,{extends:true,children:"a"},void 0,false);const constant=/*#__PURE__*/_jsxDEV("const",{a:true},void 0,false);
```
