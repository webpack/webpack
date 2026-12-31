## parses: tree

```
Program[0,185] sourceType="module"
  body[0]: FunctionDeclaration[0,51] async
    id: Identifier[15,16] name="a"
    body: BlockStatement[19,51]
      body: ReturnStatement[22,49]
        argument: JSXElement[29,48]
          openingElement: JSXOpeningElement[29,48] selfClosing
            name: JSXIdentifier[30,35] name="await"
            attributes[0]: JSXAttribute[36,43]
              name: JSXIdentifier[36,43] name="extends"
            attributes[1]: JSXAttribute[44,45]
              name: JSXIdentifier[44,45] name="b"
  body[1]: FunctionDeclaration[52,184] generator
    id: Identifier[62,63] name="c"
    body: BlockStatement[66,184]
      body[0]: VariableDeclaration[69,97] kind="const"
        declarations: VariableDeclarator[75,96]
          id: Identifier[75,76] name="d"
          init: JSXElement[79,96]
            openingElement: JSXOpeningElement[79,96] selfClosing
              name: JSXIdentifier[80,85] name="yield"
              attributes: JSXAttribute[86,93]
                name: JSXIdentifier[86,93] name="extends"
      body[1]: VariableDeclaration[99,143] kind="const"
        declarations: VariableDeclarator[105,142]
          id: Identifier[105,106] name="e"
          init: ArrowFunctionExpression[109,142] expression
            typeParameters: TSTypeParameterDeclaration[109,127]
              params: TSTypeParameter[110,125]
                name: Identifier[110,115] name="await"
                constraint: TSTypeReference[124,125]
                  typeName: Identifier[124,125] name="f"
            params: Identifier[128,136] name="g"
              typeAnnotation: TSTypeAnnotation[129,136]
                typeAnnotation: TSTypeReference[131,136]
                  typeName: Identifier[131,136] name="await"
            body: Identifier[141,142] name="g"
      body[2]: ExpressionStatement[145,182]
        expression: YieldExpression[145,181]
          argument: JSXElement[151,181]
            openingElement: JSXOpeningElement[151,170]
              name: JSXIdentifier[152,157] name="yield"
              attributes: JSXAttribute[158,169]
                name: JSXIdentifier[158,165] name="extends"
                value: JSXExpressionContainer[166,169]
                  expression: Identifier[167,168] name="h"
            children: JSXExpressionContainer[170,173]
              expression: Identifier[171,172] name="d"
            closingElement: JSXClosingElement[173,181]
              name: JSXIdentifier[175,180] name="yield"
```

## prints {"mode":"beautify"}: code

```
async function a() {
  return <await extends b />;
}
function* c() {
  const d = <yield extends />;
  const e = <await extends f>(g: await) => g;
  yield <yield extends={h}>{d}</yield>;
}
```

## prints {"mode":"minify"}: code

```
async function a(){return<await extends b/>}function*c(){const d=<yield extends/>;const e=<await extends f>(g:await)=>g;yield<yield extends={h}>{d}</yield>}
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
import { jsx as _jsx } from "react/jsx-runtime";
async function a() {
  return /*#__PURE__*/_jsx("await", { extends: true, b: true });
}
function* c() {
  const d = /*#__PURE__*/_jsx("yield", { extends: true });
  const e = <await extends f>(g: await) => g;
  yield /*#__PURE__*/_jsx("yield", { extends: h, children: d });
}
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
async function a(){return/*#__PURE__*/React.createElement("await",{extends:true,b:true})}function*c(){const d=/*#__PURE__*/React.createElement("yield",{extends:true});const e=<await extends f>(g:await)=>g;yield/*#__PURE__*/React.createElement("yield",{extends:h},d)}
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
import{jsxDEV as _jsxDEV}from"react/jsx-dev-runtime";async function a(){return/*#__PURE__*/_jsxDEV("await",{extends:true,b:true},void 0,false)}function*c(){const d=/*#__PURE__*/_jsxDEV("yield",{extends:true},void 0,false);const e=<await extends f>(g:await)=>g;yield/*#__PURE__*/_jsxDEV("yield",{extends:h,children:d},void 0,false)}
```
