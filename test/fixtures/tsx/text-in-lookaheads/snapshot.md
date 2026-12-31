## parses: tree

```
Program[0,575] sourceType="module"
  body[0]: VariableDeclaration[0,39] kind="const"
    declarations: VariableDeclarator[6,38]
      id: Identifier[6,13] name="grouped"
      init: JSXElement[17,37]
        openingElement: JSXOpeningElement[17,20]
          name: JSXIdentifier[18,19] name="p"
        children: JSXText[20,33] value="it's (grouped" raw="it's (grouped"
        closingElement: JSXClosingElement[33,37]
          name: JSXIdentifier[35,36] name="p"
  body[1]: VariableDeclaration[40,85] kind="const"
    declarations: VariableDeclarator[46,84]
      id: Identifier[46,51] name="colon"
      init: ConditionalExpression[54,84]
        test: Identifier[54,55] name="a"
        consequent: JSXElement[59,67]
          openingElement: JSXOpeningElement[59,62]
            name: JSXIdentifier[60,61] name="b"
          children: JSXText[62,63] value=")" raw=")"
          closingElement: JSXClosingElement[63,67]
            name: JSXIdentifier[65,66] name="b"
        alternate: JSXElement[71,84]
          openingElement: JSXOpeningElement[71,74]
            name: JSXIdentifier[72,73] name="c"
          children: JSXText[74,80] value="it's :" raw="it's :"
          closingElement: JSXClosingElement[80,84]
            name: JSXIdentifier[82,83] name="c"
  body[2]: VariableDeclaration[86,130] kind="const"
    declarations: VariableDeclarator[92,129]
      id: Identifier[92,97] name="arrow"
      init: ConditionalExpression[100,129]
        test: Identifier[100,101] name="a"
        consequent: ArrowFunctionExpression[104,125] expression
          params: Identifier[105,106] name="b"
          returnType: TSTypeAnnotation[107,110]
            typeAnnotation: TSTypeReference[109,110]
              typeName: Identifier[109,110] name="c"
          body: JSXElement[114,125]
            openingElement: JSXOpeningElement[114,117]
              name: JSXIdentifier[115,116] name="d"
            children: JSXText[117,121] value="it's" raw="it's"
            closingElement: JSXClosingElement[121,125]
              name: JSXIdentifier[123,124] name="d"
        alternate: Identifier[128,129] name="e"
  body[3]: VariableDeclaration[131,175] kind="const"
    declarations: VariableDeclarator[137,174]
      id: Identifier[137,145] name="defaults"
      init: ArrowFunctionExpression[148,174] expression
        params: AssignmentPattern[149,165]
          left: Identifier[149,150] name="a"
          right: JSXElement[153,165]
            openingElement: JSXOpeningElement[153,156]
              name: JSXIdentifier[154,155] name="b"
            children: JSXText[156,161] value=")it's" raw=")it's"
            closingElement: JSXClosingElement[161,165]
              name: JSXIdentifier[163,164] name="b"
        returnType: TSTypeAnnotation[166,169]
          typeAnnotation: TSTypeReference[168,169]
            typeName: Identifier[168,169] name="c"
        body: Identifier[173,174] name="a"
  body[4]: VariableDeclaration[176,251] kind="const"
    declarations: VariableDeclarator[182,250]
      id: Identifier[182,188] name="nested"
      init: ArrowFunctionExpression[191,250]
        params[0]: Identifier[192,193] name="a"
        params[1]: AssignmentPattern[195,219]
          left: Identifier[195,196] name="b"
          right: ArrayExpression[199,219]
            elements: JSXElement[200,218]
              openingElement: JSXOpeningElement[200,209]
                name: JSXIdentifier[201,202] name="c"
                attributes: JSXAttribute[203,208]
                  name: JSXIdentifier[203,204] name="d"
                  value: Literal[205,208] value=")" raw="\")\""
              children: JSXExpressionContainer[209,214]
                expression: Identifier[211,212] name="e"
              closingElement: JSXClosingElement[214,218]
                name: JSXIdentifier[216,217] name="c"
        params[2]: ObjectPattern[221,237]
          properties: Property[223,235] shorthand kind="init"
            key: Identifier[223,224] name="f"
            value: AssignmentPattern[223,235]
              left: Identifier[223,224] name="f"
              right: JSXElement[227,235]
                openingElement: JSXOpeningElement[227,230]
                  name: JSXIdentifier[228,229] name="g"
                children: JSXText[230,231] value="'" raw="'"
                closingElement: JSXClosingElement[231,235]
                  name: JSXIdentifier[233,234] name="g"
        returnType: TSTypeAnnotation[238,244]
          typeAnnotation: TSVoidKeyword[240,244]
        body: BlockStatement[248,250]
  body[5]: VariableDeclaration[252,338] kind="const"
    declarations: VariableDeclarator[258,337]
      id: Identifier[258,262] name="tags"
      init: ArrowFunctionExpression[265,337] expression
        params: AssignmentPattern[266,328]
          left: Identifier[266,267] name="a"
          right: JSXElement[270,328]
            openingElement: JSXOpeningElement[270,304]
              name: JSXMemberExpression[271,274]
                object: JSXIdentifier[271,272] name="b"
                property: JSXIdentifier[273,274] name="c"
              typeArguments: TSTypeParameterInstantiation[274,277]
                params: TSTypeReference[275,276]
                  typeName: Identifier[275,276] name="d"
              attributes[0]: JSXAttribute[278,285]
                name: JSXIdentifier[278,279] name="e"
                value: JSXExpressionContainer[280,285]
                  expression: Literal[281,284] value=")" raw="\")\""
              attributes[1]: JSXSpreadAttribute[286,292]
                argument: Identifier[290,291] name="f"
              attributes[2]: JSXAttribute[293,303]
                name: JSXIdentifier[293,294] name="g"
                value: JSXElement[295,303]
                  openingElement: JSXOpeningElement[295,298]
                    name: JSXIdentifier[296,297] name="h"
                  children: JSXText[298,299] value=")" raw=")"
                  closingElement: JSXClosingElement[299,303]
                    name: JSXIdentifier[301,302] name="h"
            children[0]: JSXExpressionContainer[304,316]
              expression: JSXEmptyExpression[305,315]
            children[1]: JSXElement[316,321]
              openingElement: JSXOpeningElement[316,321] selfClosing
                name: JSXIdentifier[317,318] name="i"
            children[2]: JSXText[321,322] value="\"" raw="\""
            closingElement: JSXClosingElement[322,328]
              name: JSXMemberExpression[324,327]
                object: JSXIdentifier[324,325] name="b"
                property: JSXIdentifier[326,327] name="c"
        returnType: TSTypeAnnotation[329,332]
          typeAnnotation: TSTypeReference[331,332]
            typeName: Identifier[331,332] name="j"
        body: Identifier[336,337] name="a"
  body[6]: VariableDeclaration[339,396] kind="const"
    declarations: VariableDeclarator[345,395]
      id: Identifier[345,357] name="asynchronous"
      init: ArrowFunctionExpression[360,395] expression async
        params: AssignmentPattern[367,377]
          left: Identifier[367,368] name="a"
          right: JSXFragment[371,377]
            openingFragment: JSXOpeningFragment[371,373]
            children: JSXText[373,374] value="(" raw="("
            closingFragment: JSXClosingFragment[374,377]
        returnType: TSTypeAnnotation[378,390]
          typeAnnotation: TSTypeReference[380,390]
            typeName: Identifier[380,387] name="Promise"
            typeArguments: TSTypeParameterInstantiation[387,390]
              params: TSTypeReference[388,389]
                typeName: Identifier[388,389] name="b"
        body: Identifier[394,395] name="a"
  body[7]: FunctionDeclaration[397,449]
    id: Identifier[406,414] name="declared"
    params: AssignmentPattern[415,427]
      left: Identifier[415,416] name="a"
      right: JSXElement[419,427]
        openingElement: JSXOpeningElement[419,422]
          name: JSXIdentifier[420,421] name="b"
        children: JSXText[422,423] value=")" raw=")"
        closingElement: JSXClosingElement[423,427]
          name: JSXIdentifier[425,426] name="b"
    returnType: TSTypeAnnotation[428,431]
      typeAnnotation: TSTypeReference[430,431]
        typeName: Identifier[430,431] name="c"
    body: BlockStatement[432,449]
      body: ReturnStatement[434,447]
        argument: JSXElement[441,446]
          openingElement: JSXOpeningElement[441,446] selfClosing
            name: JSXIdentifier[442,443] name="d"
  body[8]: ClassDeclaration[450,516]
    id: Identifier[456,457] name="A"
    body: ClassBody[458,516]
      body[0]: PropertyDefinition[460,477]
        key: Identifier[460,461] name="b"
        value: JSXElement[464,476]
          openingElement: JSXOpeningElement[464,467]
            name: JSXIdentifier[465,466] name="c"
          children: JSXText[467,472] value="it's;" raw="it's;"
          closingElement: JSXClosingElement[472,476]
            name: JSXIdentifier[474,475] name="c"
      body[1]: MethodDefinition[478,514] kind="method"
        key: Identifier[478,479] name="d"
        value: FunctionExpression[479,514]
          params: AssignmentPattern[480,492]
            left: Identifier[480,481] name="e"
            right: JSXElement[484,492]
              openingElement: JSXOpeningElement[484,487]
                name: JSXIdentifier[485,486] name="f"
              children: JSXText[487,488] value=")" raw=")"
              closingElement: JSXClosingElement[488,492]
                name: JSXIdentifier[490,491] name="f"
          returnType: TSTypeAnnotation[493,496]
            typeAnnotation: TSTypeReference[495,496]
              typeName: Identifier[495,496] name="g"
          body: BlockStatement[497,514]
            body: ReturnStatement[499,512]
              argument: JSXElement[506,511]
                openingElement: JSXOpeningElement[506,511] selfClosing
                  name: JSXIdentifier[507,508] name="h"
  body[9]: VariableDeclaration[517,574] kind="const"
    declarations: VariableDeclarator[523,573]
      id: Identifier[523,528] name="plain"
      init: ArrowFunctionExpression[531,573] expression
        params[0]: AssignmentPattern[532,541]
          left: Identifier[532,533] name="a"
          right: BinaryExpression[536,541] operator="<"
            left: Identifier[536,537] name="b"
            right: Identifier[540,541] name="c"
        params[1]: AssignmentPattern[543,564]
          left: Identifier[543,544] name="d"
          right: ArrowFunctionExpression[548,563] expression
            typeParameters: TSTypeParameterDeclaration[548,552]
              params: TSTypeParameter[549,550]
                name: Identifier[549,550] name="T"
            params: Identifier[553,557] name="e"
              typeAnnotation: TSTypeAnnotation[554,557]
                typeAnnotation: TSTypeReference[556,557]
                  typeName: Identifier[556,557] name="T"
            body: Identifier[562,563] name="e"
        returnType: TSTypeAnnotation[565,568]
          typeAnnotation: TSTypeReference[567,568]
            typeName: Identifier[567,568] name="f"
        body: Identifier[572,573] name="a"
```

## prints {"mode":"beautify"}: code

```
const grouped = <p>it's (grouped</p>;
const colon = a ? <b>)</b> : <c>it's :</c>;
const arrow = a ? (b): c => <d>it's</d> : e;
const defaults = (a = <b>)it's</b>): c => a;
const nested = (a, b = [<c d=")">{e}</c>], { f = <g>'</g> }): void => {};
const tags = (
  a = (
    <b.c<d> e={")"} {...f} g=<h>)</h>>
      {}
      <i />"
    </b.c>
  ),
): j => a;
const asynchronous = async (a = <>(</>): Promise<b> => a;
function declared(a = <b>)</b>): c {
  return <d />;
}
class A {
  b = <c>it's;</c>;
  d(e = <f>)</f>): g {
    return <h />;
  }
}
const plain = (a = b < c, d = <T,>(e: T) => e): f => a;
```

## prints {"mode":"minify"}: code

```
const grouped=<p>it's (grouped</p>;const colon=a?<b>)</b>:<c>it's :</c>;const arrow=a?(b):c=><d>it's</d>:e;const defaults=(a=<b>)it's</b>):c=>a;const nested=(a,b=[<c d=")">{e}</c>],{f=<g>'</g>}):void=>{};const tags=(a=<b.c<d>e={")"}{...f}g=<h>)</h>>{}<i/>"</b.c>):j=>a;const asynchronous=async(a=<>(</>):Promise<b>=>a;function declared(a=<b>)</b>):c{return<d/>}class A{b=<c>it's;</c>;d(e=<f>)</f>):g{return<h/>}}const plain=(a=b<c,d=<T,>(e:T)=>e):f=>a;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
import {
  jsx as _jsx,
  jsxs as _jsxs,
  Fragment as _Fragment
} from "react/jsx-runtime";
const grouped = /*#__PURE__*/_jsx("p", { children: "it's (grouped" });
const colon =
  a ? /*#__PURE__*/_jsx("b", { children: ")" }) : /*#__PURE__*/_jsx("c", {
    children: "it's :",
  });
const arrow = a ? (b): c => /*#__PURE__*/_jsx("d", { children: "it's" }) : e;
const defaults = (a = /*#__PURE__*/_jsx("b", { children: ")it's" })): c => a;
const nested = (
  a,
  b = [/*#__PURE__*/_jsx("c", { d: ")", children: e })],
  { f = /*#__PURE__*/_jsx("g", { children: "'" }) },
): void => {};
const tags = (
  a =
    /*#__PURE__*/_jsxs(b.c, {
      e: ")",
      ...f,
      g: /*#__PURE__*/_jsx("h", { children: ")" }),
      children: [/*#__PURE__*/_jsx("i", {}), '"'],
    }),
): j => a;
const asynchronous = async (
  a = /*#__PURE__*/_jsx(_Fragment, { children: "(" }),
): Promise<b> => a;
function declared(a = /*#__PURE__*/_jsx("b", { children: ")" })): c {
  return /*#__PURE__*/_jsx("d", {});
}
class A {
  b = /*#__PURE__*/_jsx("c", { children: "it's;" });
  d(e = /*#__PURE__*/_jsx("f", { children: ")" })): g {
    return /*#__PURE__*/_jsx("h", {});
  }
}
const plain = (a = b < c, d = <T,>(e: T) => e): f => a;
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
const grouped=/*#__PURE__*/React.createElement("p",null,"it's (grouped");const colon=a?/*#__PURE__*/React.createElement("b",null,")"):/*#__PURE__*/React.createElement("c",null,"it's :");const arrow=a?(b):c=>/*#__PURE__*/React.createElement("d",null,"it's"):e;const defaults=(a=/*#__PURE__*/React.createElement("b",null,")it's")):c=>a;const nested=(a,b=[/*#__PURE__*/React.createElement("c",{d:")"},e)],{f=/*#__PURE__*/React.createElement("g",null,"'")}):void=>{};const tags=(a=/*#__PURE__*/React.createElement(b.c,{e:")",...f,g:/*#__PURE__*/React.createElement("h",null,")")},/*#__PURE__*/React.createElement("i",null),'"')):j=>a;const asynchronous=async(a=/*#__PURE__*/React.createElement(React.Fragment,null,"(")):Promise<b>=>a;function declared(a=/*#__PURE__*/React.createElement("b",null,")")):c{return/*#__PURE__*/React.createElement("d",null)}class A{b=/*#__PURE__*/React.createElement("c",null,"it's;");d(e=/*#__PURE__*/React.createElement("f",null,")")):g{return/*#__PURE__*/React.createElement("h",null)}}const plain=(a=b<c,d=<T,>(e:T)=>e):f=>a;
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
import{jsxDEV as _jsxDEV,Fragment as _Fragment}from"react/jsx-dev-runtime";const grouped=/*#__PURE__*/_jsxDEV("p",{children:"it's (grouped"},void 0,false);const colon=a?/*#__PURE__*/_jsxDEV("b",{children:")"},void 0,false):/*#__PURE__*/_jsxDEV("c",{children:"it's :"},void 0,false);const arrow=a?(b):c=>/*#__PURE__*/_jsxDEV("d",{children:"it's"},void 0,false):e;const defaults=(a=/*#__PURE__*/_jsxDEV("b",{children:")it's"},void 0,false)):c=>a;const nested=(a,b=[/*#__PURE__*/_jsxDEV("c",{d:")",children:e},void 0,false)],{f=/*#__PURE__*/_jsxDEV("g",{children:"'"},void 0,false)}):void=>{};const tags=(a=/*#__PURE__*/_jsxDEV(b.c,{e:")",...f,g:/*#__PURE__*/_jsxDEV("h",{children:")"},void 0,false),children:[/*#__PURE__*/_jsxDEV("i",{},void 0,false),'"']},void 0,true)):j=>a;const asynchronous=async(a=/*#__PURE__*/_jsxDEV(_Fragment,{children:"("},void 0,false)):Promise<b>=>a;function declared(a=/*#__PURE__*/_jsxDEV("b",{children:")"},void 0,false)):c{return/*#__PURE__*/_jsxDEV("d",{},void 0,false)}class A{b=/*#__PURE__*/_jsxDEV("c",{children:"it's;"},void 0,false);d(e=/*#__PURE__*/_jsxDEV("f",{children:")"},void 0,false)):g{return/*#__PURE__*/_jsxDEV("h",{},void 0,false)}}const plain=(a=b<c,d=<T,>(e:T)=>e):f=>a;
```
