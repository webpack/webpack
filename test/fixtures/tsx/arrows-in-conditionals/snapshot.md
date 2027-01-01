## parses: tree

```
Program[0,352] sourceType="module"
  body[0]: VariableDeclaration[0,47] kind="const"
    declarations: VariableDeclarator[6,46]
      id: Identifier[6,10] name="body"
      init: ConditionalExpression[13,46]
        test: Identifier[13,14] name="a"
        consequent: ArrowFunctionExpression[17,42] expression
          params: Identifier[18,19] name="b"
          returnType: TSTypeAnnotation[20,23]
            typeAnnotation: TSTypeReference[22,23]
              typeName: Identifier[22,23] name="c"
          body: JSXElement[27,42]
            openingElement: JSXOpeningElement[27,30]
              name: JSXIdentifier[28,29] name="d"
            children: JSXText[30,38] value="it's : ," raw="it's : ,"
            closingElement: JSXClosingElement[38,42]
              name: JSXIdentifier[40,41] name="d"
        alternate: Identifier[45,46] name="e"
  body[1]: VariableDeclaration[48,94] kind="const"
    declarations: VariableDeclarator[54,93]
      id: Identifier[54,63] name="alternate"
      init: ConditionalExpression[66,93]
        test: Identifier[66,67] name="a"
        consequent: Identifier[71,72] name="b"
        alternate: ArrowFunctionExpression[76,93] expression
          params: Identifier[76,77] name="c"
          body: JSXElement[81,93]
            openingElement: JSXOpeningElement[81,84]
              name: JSXIdentifier[82,83] name="d"
            children: JSXText[84,89] value=", : )" raw=", : )"
            closingElement: JSXClosingElement[89,93]
              name: JSXIdentifier[91,92] name="d"
  body[2]: VariableDeclaration[95,162] kind="const"
    declarations: VariableDeclarator[101,161]
      id: Identifier[101,108] name="generic"
      init: ConditionalExpression[111,161]
        test: Identifier[111,112] name="a"
        consequent: ArrowFunctionExpression[115,157] expression
          params: Identifier[116,117] name="b"
          body: ArrowFunctionExpression[122,157] expression
            typeParameters: TSTypeParameterDeclaration[122,126]
              params: TSTypeParameter[123,124]
                name: Identifier[123,124] name="T"
            params: AssignmentPattern[127,144]
              left: Identifier[127,131] name="c"
                typeAnnotation: TSTypeAnnotation[128,131]
                  typeAnnotation: TSTypeReference[130,131]
                    typeName: Identifier[130,131] name="T"
              right: JSXElement[134,144]
                openingElement: JSXOpeningElement[134,137]
                  name: JSXIdentifier[135,136] name="d"
                children: JSXText[137,140] value=") :" raw=") :"
                closingElement: JSXClosingElement[140,144]
                  name: JSXIdentifier[142,143] name="d"
            body: JSXElement[149,157]
              openingElement: JSXOpeningElement[149,152]
                name: JSXIdentifier[150,151] name="e"
              children: JSXText[152,153] value=":" raw=":"
              closingElement: JSXClosingElement[153,157]
                name: JSXIdentifier[155,156] name="e"
        alternate: Identifier[160,161] name="f"
  body[3]: VariableDeclaration[163,240] kind="const"
    declarations: VariableDeclarator[169,239]
      id: Identifier[169,174] name="typed"
      init: ConditionalExpression[177,239]
        test: Identifier[177,178] name="a"
        consequent: ArrowFunctionExpression[181,231] expression
          typeParameters: TSTypeParameterDeclaration[181,185]
            params: TSTypeParameter[182,183]
              name: Identifier[182,183] name="T"
          params[0]: AssignmentPattern[186,200]
            left: Identifier[186,187] name="b"
            right: JSXElement[190,200]
              openingElement: JSXOpeningElement[190,193]
                name: JSXIdentifier[191,192] name="c"
              children: JSXText[193,196] value=") :" raw=") :"
              closingElement: JSXClosingElement[196,200]
                name: JSXIdentifier[198,199] name="c"
          params[1]: ObjectPattern[202,222]
            properties: Property[204,220] shorthand kind="init"
              key: Identifier[204,205] name="d"
              value: AssignmentPattern[204,220]
                left: Identifier[204,205] name="d"
                right: JSXElement[208,220]
                  openingElement: JSXOpeningElement[208,211]
                    name: JSXIdentifier[209,210] name="e"
                  children: JSXExpressionContainer[211,216]
                    expression: Literal[212,215] value="}" raw="\"}\""
                  closingElement: JSXClosingElement[216,220]
                    name: JSXIdentifier[218,219] name="e"
          returnType: TSTypeAnnotation[223,226]
            typeAnnotation: TSTypeReference[225,226]
              typeName: Identifier[225,226] name="f"
          body: Identifier[230,231] name="b"
        alternate: JSXElement[234,239]
          openingElement: JSXOpeningElement[234,239] selfClosing
            name: JSXIdentifier[235,236] name="g"
  body[4]: VariableDeclaration[241,309] kind="const"
    declarations: VariableDeclarator[247,308]
      id: Identifier[247,253] name="nested"
      init: ConditionalExpression[256,308]
        test: Identifier[256,257] name="a"
        consequent: ArrowFunctionExpression[260,304] expression
          params: AssignmentPattern[261,273]
            left: Identifier[261,262] name="b"
            right: JSXElement[265,273]
              openingElement: JSXOpeningElement[265,268]
                name: JSXIdentifier[266,267] name="c"
              children: JSXText[268,269] value=")" raw=")"
              closingElement: JSXClosingElement[269,273]
                name: JSXIdentifier[271,272] name="c"
          returnType: TSTypeAnnotation[274,277]
            typeAnnotation: TSTypeReference[276,277]
              typeName: Identifier[276,277] name="d"
          body: ConditionalExpression[281,304]
            test: Identifier[281,282] name="b"
            consequent: JSXElement[285,293]
              openingElement: JSXOpeningElement[285,288]
                name: JSXIdentifier[286,287] name="e"
              children: JSXText[288,289] value=":" raw=":"
              closingElement: JSXClosingElement[289,293]
                name: JSXIdentifier[291,292] name="e"
            alternate: JSXElement[296,304]
              openingElement: JSXOpeningElement[296,299]
                name: JSXIdentifier[297,298] name="f"
              children: JSXText[299,300] value=":" raw=":"
              closingElement: JSXClosingElement[300,304]
                name: JSXIdentifier[302,303] name="f"
        alternate: Identifier[307,308] name="g"
  body[5]: VariableDeclaration[310,351] kind="const"
    declarations: VariableDeclarator[316,350]
      id: Identifier[316,324] name="compared"
      init: ConditionalExpression[327,350]
        test: Identifier[327,328] name="a"
        consequent: ArrowFunctionExpression[331,346] expression
          params: Identifier[332,333] name="b"
          returnType: TSTypeAnnotation[334,337]
            typeAnnotation: TSTypeReference[336,337]
              typeName: Identifier[336,337] name="c"
          body: BinaryExpression[341,346] operator="<"
            left: Identifier[341,342] name="d"
            right: Identifier[345,346] name="e"
        alternate: Identifier[349,350] name="f"
```

## prints {"mode":"beautify"}: code

```
const body = a ? (b): c => <d>it's : ,</d> : e;
const alternate = a ? b : (c) => <d>, : )</d>;
const generic = a ? (b) => <T,>(c: T = <d>) :</d>) => <e>:</e> : f;
const typed = a ? <T,>(b = <c>) :</c>, { d = <e>{"}"}</e> }): f => b : <g />;
const nested = a ? (b = <c>)</c>): d => b ? <e>:</e> : <f>:</f> : g;
const compared = a ? (b): c => d < e : f;
```

## prints {"mode":"minify"}: code

```
const body=a?(b):c=><d>it's : ,</d>:e;const alternate=a?b:(c)=><d>, : )</d>;const generic=a?(b)=><T,>(c:T=<d>) :</d>)=><e>:</e>:f;const typed=a?<T,>(b=<c>) :</c>,{d=<e>{"}"}</e>}):f=>b:<g/>;const nested=a?(b=<c>)</c>):d=>b?<e>:</e>:<f>:</f>:g;const compared=a?(b):c=>d<e:f;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
import { jsx as _jsx } from "react/jsx-runtime";
const body = a ? (b): c => /*#__PURE__*/_jsx("d", { children: "it's : ," }) : e;
const alternate = a ? b : (c) => /*#__PURE__*/_jsx("d", { children: ", : )" });
const generic =
  a ? (b) => <T,>(
    c: T = /*#__PURE__*/_jsx("d", { children: ") :" }),
  ) => /*#__PURE__*/_jsx("e", { children: ":" }) : f;
const typed =
  a ? <T,>(
    b = /*#__PURE__*/_jsx("c", { children: ") :" }),
    { d = /*#__PURE__*/_jsx("e", { children: "}" }) },
  ): f => b : /*#__PURE__*/_jsx("g", {});
const nested =
  a ? (
    b = /*#__PURE__*/_jsx("c", { children: ")" }),
  ): d => b ? /*#__PURE__*/_jsx("e", { children: ":" }) : /*#__PURE__*/_jsx(
    "f",
    { children: ":" }
  ) : g;
const compared = a ? (b): c => d < e : f;
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
const body=a?(b):c=>/*#__PURE__*/React.createElement("d",null,"it's : ,"):e;const alternate=a?b:(c)=>/*#__PURE__*/React.createElement("d",null,", : )");const generic=a?(b)=><T,>(c:T=/*#__PURE__*/React.createElement("d",null,") :"))=>/*#__PURE__*/React.createElement("e",null,":"):f;const typed=a?<T,>(b=/*#__PURE__*/React.createElement("c",null,") :"),{d=/*#__PURE__*/React.createElement("e",null,"}")}):f=>b:/*#__PURE__*/React.createElement("g",null);const nested=a?(b=/*#__PURE__*/React.createElement("c",null,")")):d=>b?/*#__PURE__*/React.createElement("e",null,":"):/*#__PURE__*/React.createElement("f",null,":"):g;const compared=a?(b):c=>d<e:f;
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
import{jsxDEV as _jsxDEV}from"react/jsx-dev-runtime";const body=a?(b):c=>/*#__PURE__*/_jsxDEV("d",{children:"it's : ,"},void 0,false):e;const alternate=a?b:(c)=>/*#__PURE__*/_jsxDEV("d",{children:", : )"},void 0,false);const generic=a?(b)=><T,>(c:T=/*#__PURE__*/_jsxDEV("d",{children:") :"},void 0,false))=>/*#__PURE__*/_jsxDEV("e",{children:":"},void 0,false):f;const typed=a?<T,>(b=/*#__PURE__*/_jsxDEV("c",{children:") :"},void 0,false),{d=/*#__PURE__*/_jsxDEV("e",{children:"}"},void 0,false)}):f=>b:/*#__PURE__*/_jsxDEV("g",{},void 0,false);const nested=a?(b=/*#__PURE__*/_jsxDEV("c",{children:")"},void 0,false)):d=>b?/*#__PURE__*/_jsxDEV("e",{children:":"},void 0,false):/*#__PURE__*/_jsxDEV("f",{children:":"},void 0,false):g;const compared=a?(b):c=>d<e:f;
```
