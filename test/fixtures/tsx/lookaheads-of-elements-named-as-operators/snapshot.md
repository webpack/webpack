## parses: tree

```
Program[0,291] sourceType="module"
  body[0]: VariableDeclaration[0,76] kind="const"
    declarations: VariableDeclarator[6,75]
      id: Identifier[6,7] name="a"
      init: ArrowFunctionExpression[10,75] expression
        params: AssignmentPattern[11,66]
          left: Identifier[11,12] name="b"
          right: FunctionExpression[15,66] generator
            body: BlockStatement[28,66]
              body: ReturnStatement[30,64]
                argument: JSXElement[37,63]
                  openingElement: JSXOpeningElement[37,54]
                    name: JSXIdentifier[38,43] name="yield"
                    attributes[0]: JSXAttribute[44,51]
                      name: JSXIdentifier[44,51] name="extends"
                    attributes[1]: JSXAttribute[52,53]
                      name: JSXIdentifier[52,53] name="c"
                  children: JSXText[54,55] value="'" raw="'"
                  closingElement: JSXClosingElement[55,63]
                    name: JSXIdentifier[57,62] name="yield"
        returnType: TSTypeAnnotation[67,70]
          typeAnnotation: TSTypeReference[69,70]
            typeName: Identifier[69,70] name="d"
        body: Identifier[74,75] name="b"
  body[1]: VariableDeclaration[77,140] kind="const"
    declarations: VariableDeclarator[83,139]
      id: Identifier[83,84] name="e"
      init: ArrowFunctionExpression[87,139] expression
        params: AssignmentPattern[88,130]
          left: Identifier[88,89] name="b"
          right: ArrowFunctionExpression[92,130] expression async
            body: JSXElement[104,130]
              openingElement: JSXOpeningElement[104,121]
                name: JSXIdentifier[105,110] name="await"
                attributes[0]: JSXAttribute[111,118]
                  name: JSXIdentifier[111,118] name="extends"
                attributes[1]: JSXAttribute[119,120]
                  name: JSXIdentifier[119,120] name="c"
              children: JSXText[121,122] value=")" raw=")"
              closingElement: JSXClosingElement[122,130]
                name: JSXIdentifier[124,129] name="await"
        returnType: TSTypeAnnotation[131,134]
          typeAnnotation: TSTypeReference[133,134]
            typeName: Identifier[133,134] name="d"
        body: Identifier[138,139] name="b"
  body[2]: VariableDeclaration[141,197] kind="const"
    declarations: VariableDeclarator[147,196]
      id: Identifier[147,148] name="f"
      init: ArrowFunctionExpression[151,196] expression
        params: AssignmentPattern[152,187]
          left: Identifier[152,153] name="b"
          right: ArrowFunctionExpression[156,187] expression
            typeParameters: TSTypeParameterDeclaration[156,174]
              params: TSTypeParameter[157,173]
                name: Identifier[157,163] name="yield_"
                constraint: TSTypeReference[172,173]
                  typeName: Identifier[172,173] name="c"
            params: Identifier[175,181] name="g"
              typeAnnotation: TSTypeAnnotation[176,181]
                typeAnnotation: TSLiteralType[178,181]
                  literal: Literal[178,181] value=")" raw="\")\""
            body: Identifier[186,187] name="g"
        returnType: TSTypeAnnotation[188,191]
          typeAnnotation: TSTypeReference[190,191]
            typeName: Identifier[190,191] name="d"
        body: Identifier[195,196] name="b"
  body[3]: ExportNamedDeclaration[198,239] exportKind="value"
    declaration: VariableDeclaration[205,239] kind="const"
      declarations: VariableDeclarator[211,238]
        id: Identifier[211,212] name="h"
        init: ArrowFunctionExpression[215,238] expression
          typeParameters: TSTypeParameterDeclaration[215,223]
            params: TSTypeParameter[216,221]
              name: Identifier[216,221] name="await"
          params: Identifier[224,232] name="b"
            typeAnnotation: TSTypeAnnotation[225,232]
              typeAnnotation: TSTypeReference[227,232]
                typeName: Identifier[227,232] name="await"
          body: Identifier[237,238] name="b"
  body[4]: ExportNamedDeclaration[240,290] exportKind="value"
    declaration: VariableDeclaration[247,290] kind="const"
      declarations: VariableDeclarator[253,289]
        id: Identifier[253,254] name="i"
        init: ArrowFunctionExpression[257,289] expression
          typeParameters: TSTypeParameterDeclaration[257,274]
            params: TSTypeParameter[258,273]
              name: Identifier[258,263] name="await"
              constraint: TSTypeReference[272,273]
                typeName: Identifier[272,273] name="c"
          params: Identifier[275,283] name="b"
            typeAnnotation: TSTypeAnnotation[276,283]
              typeAnnotation: TSTypeReference[278,283]
                typeName: Identifier[278,283] name="await"
          body: Identifier[288,289] name="b"
```

## prints {"mode":"beautify"}: code

```
const a = (
  b = function* () {
    return (
      <yield extends c>
        '
      </yield>
    );
  },
): d => b;
const e = (
  b = async () => (
    <await extends c>
      )
    </await>
  ),
): d => b;
const f = (b = <yield_ extends c>(g: ")") => g): d => b;
export const h = <await,>(b: await) => b;
export const i = <await extends c>(b: await) => b;
```

## prints {"mode":"minify"}: code

```
const a=(b=function*(){return<yield extends c>'</yield>}):d=>b;const e=(b=async()=><await extends c>)</await>):d=>b;const f=(b=<yield_ extends c>(g:")")=>g):d=>b;export const h=<await,>(b:await)=>b;export const i=<await extends c>(b:await)=>b;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
import { jsx as _jsx } from "react/jsx-runtime";
const a = (
  b = function* () {
    return /*#__PURE__*/_jsx("yield", {
      extends: true,
      c: true,
      children: "'",
    });
  },
): d => b;
const e = (
  b = async () => /*#__PURE__*/_jsx("await", {
    extends: true,
    c: true,
    children: ")",
  }),
): d => b;
const f = (b = <yield_ extends c>(g: ")") => g): d => b;
export const h = <await,>(b: await) => b;
export const i = <await extends c>(b: await) => b;
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
const a=(b=function*(){return/*#__PURE__*/React.createElement("yield",{extends:true,c:true},"'")}):d=>b;const e=(b=async()=>/*#__PURE__*/React.createElement("await",{extends:true,c:true},")")):d=>b;const f=(b=<yield_ extends c>(g:")")=>g):d=>b;export const h=<await,>(b:await)=>b;export const i=<await extends c>(b:await)=>b;
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
import{jsxDEV as _jsxDEV}from"react/jsx-dev-runtime";const a=(b=function*(){return/*#__PURE__*/_jsxDEV("yield",{extends:true,c:true,children:"'"},void 0,false)}):d=>b;const e=(b=async()=>/*#__PURE__*/_jsxDEV("await",{extends:true,c:true,children:")"},void 0,false)):d=>b;const f=(b=<yield_ extends c>(g:")")=>g):d=>b;export const h=<await,>(b:await)=>b;export const i=<await extends c>(b:await)=>b;
```
