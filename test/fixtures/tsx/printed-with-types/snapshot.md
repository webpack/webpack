## parses: tree

```
Program[0,515] sourceType="module"
  body[0]: VariableDeclaration[0,28] kind="const"
    declarations: VariableDeclarator[6,27]
      id: Identifier[6,9] name="one"
      init: ArrowFunctionExpression[12,27] expression
        typeParameters: TSTypeParameterDeclaration[12,16]
          params: TSTypeParameter[13,14]
            name: Identifier[13,14] name="T"
        params: Identifier[17,21] name="x"
          typeAnnotation: TSTypeAnnotation[18,21]
            typeAnnotation: TSTypeReference[20,21]
              typeName: Identifier[20,21] name="T"
        body: Identifier[26,27] name="x"
  body[1]: VariableDeclaration[29,68] kind="const"
    declarations: VariableDeclarator[35,67]
      id: Identifier[35,43] name="constant"
      init: ArrowFunctionExpression[46,67] expression
        typeParameters: TSTypeParameterDeclaration[46,56]
          params: TSTypeParameter[47,54] const
            name: Identifier[53,54] name="T"
        params: Identifier[57,61] name="x"
          typeAnnotation: TSTypeAnnotation[58,61]
            typeAnnotation: TSTypeReference[60,61]
              typeName: Identifier[60,61] name="T"
        body: Identifier[66,67] name="x"
  body[2]: VariableDeclaration[69,112] kind="const"
    declarations: VariableDeclarator[75,111]
      id: Identifier[75,84] name="defaulted"
      init: ArrowFunctionExpression[87,111] expression
        typeParameters: TSTypeParameterDeclaration[87,100]
          params: TSTypeParameter[88,98]
            name: Identifier[88,89] name="T"
            default: TSStringKeyword[92,98]
        params: Identifier[101,105] name="x"
          typeAnnotation: TSTypeAnnotation[102,105]
            typeAnnotation: TSTypeReference[104,105]
              typeName: Identifier[104,105] name="T"
        body: Identifier[110,111] name="x"
  body[3]: VariableDeclaration[113,173] kind="const"
    declarations: VariableDeclarator[119,172]
      id: Identifier[119,127] name="extended"
      init: ArrowFunctionExpression[130,172] expression
        typeParameters: TSTypeParameterDeclaration[130,143]
          params: TSTypeParameter[131,142]
            name: Identifier[131,132] name="T"
            constraint: TSTypeReference[141,142]
              typeName: Identifier[141,142] name="U"
        params: Identifier[144,148] name="x"
          typeAnnotation: TSTypeAnnotation[145,148]
            typeAnnotation: TSTypeReference[147,148]
              typeName: Identifier[147,148] name="T"
        body: JSXElement[153,172]
          openingElement: JSXOpeningElement[153,172] selfClosing
            name: JSXIdentifier[154,155] name="a"
            typeArguments: TSTypeParameterInstantiation[155,158]
              params: TSTypeReference[156,157]
                typeName: Identifier[156,157] name="T"
            attributes: JSXAttribute[159,169]
              name: JSXIdentifier[159,160] name="b"
              value: JSXExpressionContainer[161,169]
                expression: TSAsExpression[162,168]
                  expression: Identifier[162,163] name="x"
                  typeAnnotation: TSTypeReference[167,168]
                    typeName: Identifier[167,168] name="U"
  body[4]: VariableDeclaration[174,210] kind="const"
    declarations: VariableDeclarator[180,209]
      id: Identifier[180,183] name="two"
      init: ArrowFunctionExpression[186,209] expression
        typeParameters: TSTypeParameterDeclaration[186,192]
          params[0]: TSTypeParameter[187,188]
            name: Identifier[187,188] name="T"
          params[1]: TSTypeParameter[190,191]
            name: Identifier[190,191] name="U"
        params[0]: Identifier[193,197] name="x"
          typeAnnotation: TSTypeAnnotation[194,197]
            typeAnnotation: TSTypeReference[196,197]
              typeName: Identifier[196,197] name="T"
        params[1]: Identifier[199,203] name="y"
          typeAnnotation: TSTypeAnnotation[200,203]
            typeAnnotation: TSTypeReference[202,203]
              typeName: Identifier[202,203] name="U"
        body: Identifier[208,209] name="x"
  body[5]: VariableDeclaration[211,247] kind="const"
    declarations: VariableDeclarator[217,246]
      id: Identifier[217,222] name="later"
      init: ArrowFunctionExpression[225,246] expression async
        typeParameters: TSTypeParameterDeclaration[231,235]
          params: TSTypeParameter[232,233]
            name: Identifier[232,233] name="T"
        params: Identifier[236,240] name="x"
          typeAnnotation: TSTypeAnnotation[237,240]
            typeAnnotation: TSTypeReference[239,240]
              typeName: Identifier[239,240] name="T"
        body: Identifier[245,246] name="x"
  body[6]: FunctionDeclaration[248,310]
    id: Identifier[257,262] name="plain"
    typeParameters: TSTypeParameterDeclaration[262,265]
      params: TSTypeParameter[263,264]
        name: Identifier[263,264] name="T"
    params: Identifier[266,270] name="x"
      typeAnnotation: TSTypeAnnotation[267,270]
        typeAnnotation: TSTypeReference[269,270]
          typeName: Identifier[269,270] name="T"
    body: BlockStatement[272,310]
      body: ReturnStatement[274,308]
        argument: JSXElement[281,307]
          openingElement: JSXOpeningElement[281,284]
            name: JSXIdentifier[282,283] name="a"
          children[0]: JSXExpressionContainer[284,288]
            expression: TSNonNullExpression[285,287]
              expression: Identifier[285,286] name="x"
          children[1]: JSXExpressionContainer[288,303]
            expression: TSSatisfiesExpression[289,302]
              expression: Identifier[289,290] name="x"
              typeAnnotation: TSTypeReference[301,302]
                typeName: Identifier[301,302] name="U"
          closingElement: JSXClosingElement[303,307]
            name: JSXIdentifier[305,306] name="a"
  body[7]: VariableDeclaration[311,387] kind="const"
    declarations: VariableDeclarator[317,386]
      id: Identifier[317,324] name="wrapped"
      init: ArrayExpression[327,386]
        elements[0]: TSNonNullExpression[328,336]
          expression: JSXElement[329,334]
            openingElement: JSXOpeningElement[329,334] selfClosing
              name: JSXIdentifier[330,331] name="a"
        elements[1]: TSInstantiationExpression[338,348]
          expression: JSXElement[339,344]
            openingElement: JSXOpeningElement[339,344] selfClosing
              name: JSXIdentifier[340,341] name="a"
          typeArguments: TSTypeParameterInstantiation[345,348]
            params: TSTypeReference[346,347]
              typeName: Identifier[346,347] name="b"
        elements[2]: TSAsExpression[350,360]
          expression: JSXElement[350,355]
            openingElement: JSXOpeningElement[350,355] selfClosing
              name: JSXIdentifier[351,352] name="a"
          typeAnnotation: TSTypeReference[359,360]
            typeName: Identifier[359,360] name="b"
        elements[3]: BinaryExpression[362,374] operator="<"
          left: TSNonNullExpression[362,370]
            expression: JSXElement[363,368]
              openingElement: JSXOpeningElement[363,368] selfClosing
                name: JSXIdentifier[364,365] name="a"
          right: Identifier[373,374] name="c"
        elements[4]: BinaryExpression[376,385] operator="<"
          left: Identifier[376,377] name="a"
          right: JSXElement[380,385]
            openingElement: JSXOpeningElement[380,385] selfClosing
              name: JSXIdentifier[381,382] name="b"
  body[8]: VariableDeclaration[388,489] kind="const"
    declarations: VariableDeclarator[394,488]
      id: Identifier[394,398] name="long"
      init: JSXElement[401,488]
        openingElement: JSXOpeningElement[401,488] selfClosing
          name: JSXIdentifier[402,411] name="Component"
          typeArguments: TSTypeParameterInstantiation[411,426]
            params[0]: TSTypeReference[412,417]
              typeName: Identifier[412,417] name="First"
            params[1]: TSTypeReference[419,425]
              typeName: Identifier[419,425] name="Second"
          attributes[0]: JSXAttribute[427,459]
            name: JSXIdentifier[427,436] name="attribute"
            value: Literal[437,459] value="a value that is long" raw="\"a value that is long\""
          attributes[1]: JSXAttribute[460,485]
            name: JSXIdentifier[460,467] name="another"
            value: JSXExpressionContainer[468,485]
              expression: TSAsExpression[469,484]
                expression: Identifier[469,474] name="value"
                typeAnnotation: TSStringKeyword[478,484]
  body[9]: VariableDeclaration[490,514] kind="const"
    declarations: VariableDeclarator[496,513]
      id: Identifier[496,503] name="pattern"
      init: BinaryExpression[506,513] operator="<"
        left: Identifier[506,507] name="a"
        right: Literal[510,513] raw="/b/"
```

## prints {"mode":"beautify"}: code

```
const one = <T,>(x: T) => x;
const constant = <const T,>(x: T) => x;
const defaulted = <T = string,>(x: T) => x;
const extended = <T extends U>(x: T) => <a<T> b={x as U} />;
const two = <T, U>(x: T, y: U) => x;
const later = async <T,>(x: T) => x;
function plain<T>(x: T) {
  return (
    <a>
      {x!}
      {x satisfies U}
    </a>
  );
}
const wrapped = [(<a />)!, (<a />)<b>, <a /> as b, (<a />)! < c, a < <b />];
const long = (
  <Component<First, Second>
    attribute="a value that is long"
    another={value as string}
  />
);
const pattern = a < /b/;
```

## prints {"mode":"minify"}: code

```
const one=<T,>(x:T)=>x;const constant=<const T,>(x:T)=>x;const defaulted=<T=string>(x:T)=>x;const extended=<T extends U>(x:T)=><a<T>b={x as U}/>;const two=<T,U>(x:T,y:U)=>x;const later=async<T,>(x:T)=>x;function plain<T>(x:T){return<a>{x!}{x satisfies U}</a>}const wrapped=[(<a/>)!,(<a/>)<b>,<a/>as b,(<a/>)!<c,a< <b/>];const long=<Component<First,Second>attribute="a value that is long"another={value as string}/>;const pattern=a< /b/;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const one = <T,>(x: T) => x;
const constant = <const T,>(x: T) => x;
const defaulted = <T = string,>(x: T) => x;
const extended = <T extends U>(x: T) => /*#__PURE__*/_jsx("a", { b: x as U });
const two = <T, U>(x: T, y: U) => x;
const later = async <T,>(x: T) => x;
function plain<T>(x: T) {
  return /*#__PURE__*/_jsxs("a", { children: [x!, x satisfies U] });
}
const wrapped = [
  (/*#__PURE__*/_jsx("a", {}))!,
  /*#__PURE__*/_jsx("a", {})<b>,
  /*#__PURE__*/_jsx("a", {}) as b,
  (/*#__PURE__*/_jsx("a", {}))! < c,
  a < /*#__PURE__*/_jsx("b", {})
];
const long =
  /*#__PURE__*/_jsx(Component, {
    attribute: "a value that is long",
    another: value as string,
  });
const pattern = a < /b/;
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
const one=<T,>(x:T)=>x;const constant=<const T,>(x:T)=>x;const defaulted=<T=string>(x:T)=>x;const extended=<T extends U>(x:T)=>/*#__PURE__*/React.createElement("a",{b:x as U});const two=<T,U>(x:T,y:U)=>x;const later=async<T,>(x:T)=>x;function plain<T>(x:T){return/*#__PURE__*/React.createElement("a",null,x!,x satisfies U)}const wrapped=[(/*#__PURE__*/React.createElement("a",null))!,/*#__PURE__*/React.createElement("a",null)<b>,/*#__PURE__*/React.createElement("a",null)as b,(/*#__PURE__*/React.createElement("a",null))!<c,a< /*#__PURE__*/React.createElement("b",null)];const long=/*#__PURE__*/React.createElement(Component,{attribute:"a value that is long",another:value as string});const pattern=a< /b/;
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
import{jsxDEV as _jsxDEV}from"react/jsx-dev-runtime";const one=<T,>(x:T)=>x;const constant=<const T,>(x:T)=>x;const defaulted=<T=string>(x:T)=>x;const extended=<T extends U>(x:T)=>/*#__PURE__*/_jsxDEV("a",{b:x as U},void 0,false);const two=<T,U>(x:T,y:U)=>x;const later=async<T,>(x:T)=>x;function plain<T>(x:T){return/*#__PURE__*/_jsxDEV("a",{children:[x!,x satisfies U]},void 0,true)}const wrapped=[(/*#__PURE__*/_jsxDEV("a",{},void 0,false))!,/*#__PURE__*/_jsxDEV("a",{},void 0,false)<b>,/*#__PURE__*/_jsxDEV("a",{},void 0,false)as b,(/*#__PURE__*/_jsxDEV("a",{},void 0,false))!<c,a< /*#__PURE__*/_jsxDEV("b",{},void 0,false)];const long=/*#__PURE__*/_jsxDEV(Component,{attribute:"a value that is long",another:value as string},void 0,false);const pattern=a< /b/;
```
