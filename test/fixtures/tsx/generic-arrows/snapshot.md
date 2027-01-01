## parses: tree

```
Program[0,273] sourceType="module"
  body[0]: VariableDeclaration[0,42] kind="const"
    declarations: VariableDeclarator[6,41]
      id: Identifier[6,14] name="trailing"
      init: ArrowFunctionExpression[17,41] expression
        typeParameters: TSTypeParameterDeclaration[17,21]
          params: TSTypeParameter[18,19]
            name: Identifier[18,19] name="T"
        params: Identifier[22,26] name="a"
          typeAnnotation: TSTypeAnnotation[23,26]
            typeAnnotation: TSTypeReference[25,26]
              typeName: Identifier[25,26] name="T"
        body: JSXElement[31,41]
          openingElement: JSXOpeningElement[31,34]
            name: JSXIdentifier[32,33] name="b"
          children: JSXExpressionContainer[34,37]
            expression: Identifier[35,36] name="a"
          closingElement: JSXClosingElement[37,41]
            name: JSXIdentifier[39,40] name="b"
  body[1]: VariableDeclaration[43,86] kind="const"
    declarations: VariableDeclarator[49,85]
      id: Identifier[49,56] name="several"
      init: ArrowFunctionExpression[59,85] expression
        typeParameters: TSTypeParameterDeclaration[59,65]
          params[0]: TSTypeParameter[60,61]
            name: Identifier[60,61] name="T"
          params[1]: TSTypeParameter[63,64]
            name: Identifier[63,64] name="U"
        params[0]: Identifier[66,70] name="a"
          typeAnnotation: TSTypeAnnotation[67,70]
            typeAnnotation: TSTypeReference[69,70]
              typeName: Identifier[69,70] name="T"
        params[1]: Identifier[72,76] name="b"
          typeAnnotation: TSTypeAnnotation[73,76]
            typeAnnotation: TSTypeReference[75,76]
              typeName: Identifier[75,76] name="U"
        returnType: TSTypeAnnotation[77,80]
          typeAnnotation: TSTypeReference[79,80]
            typeName: Identifier[79,80] name="U"
        body: Identifier[84,85] name="b"
  body[2]: VariableDeclaration[87,132] kind="const"
    declarations: VariableDeclarator[93,131]
      id: Identifier[93,104] name="constrained"
      init: ArrowFunctionExpression[107,131] expression
        typeParameters: TSTypeParameterDeclaration[107,120]
          params: TSTypeParameter[108,119]
            name: Identifier[108,109] name="T"
            constraint: TSTypeReference[118,119]
              typeName: Identifier[118,119] name="U"
        params: Identifier[121,125] name="a"
          typeAnnotation: TSTypeAnnotation[122,125]
            typeAnnotation: TSTypeReference[124,125]
              typeName: Identifier[124,125] name="T"
        body: Identifier[130,131] name="a"
  body[3]: VariableDeclaration[133,172] kind="const"
    declarations: VariableDeclarator[139,171]
      id: Identifier[139,147] name="assigned"
      init: ArrowFunctionExpression[150,171] expression
        typeParameters: TSTypeParameterDeclaration[150,160]
          params: TSTypeParameter[151,158]
            name: Identifier[151,152] name="T"
            default: TSAnyKeyword[155,158]
        params: Identifier[161,165] name="a"
          typeAnnotation: TSTypeAnnotation[162,165]
            typeAnnotation: TSTypeReference[164,165]
              typeName: Identifier[164,165] name="T"
        body: Identifier[170,171] name="a"
  body[4]: VariableDeclaration[173,212] kind="const"
    declarations: VariableDeclarator[179,211]
      id: Identifier[179,187] name="constant"
      init: ArrowFunctionExpression[190,211] expression
        typeParameters: TSTypeParameterDeclaration[190,200]
          params: TSTypeParameter[191,198] const
            name: Identifier[197,198] name="T"
        params: Identifier[201,205] name="a"
          typeAnnotation: TSTypeAnnotation[202,205]
            typeAnnotation: TSTypeReference[204,205]
              typeName: Identifier[204,205] name="T"
        body: Identifier[210,211] name="a"
  body[5]: VariableDeclaration[213,272] kind="const"
    declarations: VariableDeclarator[219,271]
      id: Identifier[219,231] name="asynchronous"
      init: ArrowFunctionExpression[234,271] expression async
        typeParameters: TSTypeParameterDeclaration[240,244]
          params: TSTypeParameter[241,242]
            name: Identifier[241,242] name="T"
        params: Identifier[245,249] name="a"
          typeAnnotation: TSTypeAnnotation[246,249]
            typeAnnotation: TSTypeReference[248,249]
              typeName: Identifier[248,249] name="T"
        returnType: TSTypeAnnotation[250,262]
          typeAnnotation: TSTypeReference[252,262]
            typeName: Identifier[252,259] name="Promise"
            typeArguments: TSTypeParameterInstantiation[259,262]
              params: TSTypeReference[260,261]
                typeName: Identifier[260,261] name="T"
        body: JSXElement[266,271]
          openingElement: JSXOpeningElement[266,271] selfClosing
            name: JSXIdentifier[267,268] name="b"
```

## prints {"mode":"beautify"}: code

```
const trailing = <T,>(a: T) => <b>{a}</b>;
const several = <T, U>(a: T, b: U): U => b;
const constrained = <T extends U>(a: T) => a;
const assigned = <T = any,>(a: T) => a;
const constant = <const T,>(a: T) => a;
const asynchronous = async <T,>(a: T): Promise<T> => <b />;
```

## prints {"mode":"minify"}: code

```
const trailing=<T,>(a:T)=><b>{a}</b>;const several=<T,U>(a:T,b:U):U=>b;const constrained=<T extends U>(a:T)=>a;const assigned=<T=any>(a:T)=>a;const constant=<const T,>(a:T)=>a;const asynchronous=async<T,>(a:T):Promise<T>=><b/>;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
import { jsx as _jsx } from "react/jsx-runtime";
const trailing = <T,>(a: T) => /*#__PURE__*/_jsx("b", { children: a });
const several = <T, U>(a: T, b: U): U => b;
const constrained = <T extends U>(a: T) => a;
const assigned = <T = any,>(a: T) => a;
const constant = <const T,>(a: T) => a;
const asynchronous = async <T,>(a: T): Promise<T> => /*#__PURE__*/_jsx("b", {});
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
const trailing=<T,>(a:T)=>/*#__PURE__*/React.createElement("b",null,a);const several=<T,U>(a:T,b:U):U=>b;const constrained=<T extends U>(a:T)=>a;const assigned=<T=any>(a:T)=>a;const constant=<const T,>(a:T)=>a;const asynchronous=async<T,>(a:T):Promise<T>=>/*#__PURE__*/React.createElement("b",null);
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
import{jsxDEV as _jsxDEV}from"react/jsx-dev-runtime";const trailing=<T,>(a:T)=>/*#__PURE__*/_jsxDEV("b",{children:a},void 0,false);const several=<T,U>(a:T,b:U):U=>b;const constrained=<T extends U>(a:T)=>a;const assigned=<T=any>(a:T)=>a;const constant=<const T,>(a:T)=>a;const asynchronous=async<T,>(a:T):Promise<T>=>/*#__PURE__*/_jsxDEV("b",{},void 0,false);
```
