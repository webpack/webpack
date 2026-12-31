## parses: tree

```
Program[0,606] sourceType="module"
  body[0]: VariableDeclaration[0,57] kind="const"
    declarations: VariableDeclarator[6,56]
      id: Identifier[6,13] name="awaited"
      init: ArrowFunctionExpression[16,56] expression
        params: AssignmentPattern[17,47]
          left: Identifier[17,18] name="a"
          right: ArrowFunctionExpression[21,47] expression async
            body: AwaitExpression[33,47]
              argument: JSXElement[39,47]
                openingElement: JSXOpeningElement[39,42]
                  name: JSXIdentifier[40,41] name="b"
                children: JSXText[42,43] value="'" raw="'"
                closingElement: JSXClosingElement[43,47]
                  name: JSXIdentifier[45,46] name="b"
        returnType: TSTypeAnnotation[48,51]
          typeAnnotation: TSTypeReference[50,51]
            typeName: Identifier[50,51] name="c"
        body: Identifier[55,56] name="a"
  body[1]: VariableDeclaration[58,116] kind="const"
    declarations: VariableDeclarator[64,115]
      id: Identifier[64,68] name="body"
      init: ConditionalExpression[71,115]
        test: Identifier[71,72] name="d"
        consequent: ArrowFunctionExpression[75,111] expression
          params: Identifier[76,77] name="a"
          returnType: TSTypeAnnotation[78,81]
            typeAnnotation: TSTypeReference[80,81]
              typeName: Identifier[80,81] name="c"
          body: ArrowFunctionExpression[85,111] expression async
            body: AwaitExpression[97,111]
              argument: JSXElement[103,111]
                openingElement: JSXOpeningElement[103,106]
                  name: JSXIdentifier[104,105] name="b"
                children: JSXText[106,107] value=":" raw=":"
                closingElement: JSXClosingElement[107,111]
                  name: JSXIdentifier[109,110] name="b"
        alternate: Identifier[114,115] name="e"
  body[2]: VariableDeclaration[117,186] kind="const"
    declarations: VariableDeclarator[123,185]
      id: Identifier[123,127] name="each"
      init: ArrowFunctionExpression[130,185] expression
        params: AssignmentPattern[131,176]
          left: Identifier[131,132] name="a"
          right: ArrowFunctionExpression[135,176]
            body: BlockStatement[141,176]
              body: ForOfStatement[143,174]
                left: VariableDeclaration[148,155] kind="const"
                  declarations: VariableDeclarator[154,155]
                    id: Identifier[154,155] name="b"
                right: JSXElement[159,167]
                  openingElement: JSXOpeningElement[159,162]
                    name: JSXIdentifier[160,161] name="c"
                  children: JSXText[162,163] value="'" raw="'"
                  closingElement: JSXClosingElement[163,167]
                    name: JSXIdentifier[165,166] name="c"
                body: ExpressionStatement[169,174]
                  expression: CallExpression[169,173]
                    callee: Identifier[169,170] name="d"
                    arguments: Identifier[171,172] name="b"
        returnType: TSTypeAnnotation[177,180]
          typeAnnotation: TSTypeReference[179,180]
            typeName: Identifier[179,180] name="c"
        body: Identifier[184,185] name="a"
  body[3]: VariableDeclaration[187,250] kind="const"
    declarations: VariableDeclarator[193,249]
      id: Identifier[193,200] name="yielded"
      init: ArrowFunctionExpression[203,249] expression
        params: AssignmentPattern[204,240]
          left: Identifier[204,205] name="a"
          right: FunctionExpression[208,240] generator
            body: BlockStatement[221,240]
              body: ExpressionStatement[223,238]
                expression: YieldExpression[223,237]
                  argument: JSXElement[229,237]
                    openingElement: JSXOpeningElement[229,232]
                      name: JSXIdentifier[230,231] name="b"
                    children: JSXText[232,233] value="'" raw="'"
                    closingElement: JSXClosingElement[233,237]
                      name: JSXIdentifier[235,236] name="b"
        returnType: TSTypeAnnotation[241,244]
          typeAnnotation: TSTypeReference[243,244]
            typeName: Identifier[243,244] name="c"
        body: Identifier[248,249] name="a"
  body[4]: VariableDeclaration[251,301] kind="const"
    declarations: VariableDeclarator[257,300]
      id: Identifier[257,265] name="compared"
      init: ArrowFunctionExpression[268,300] expression
        params[0]: AssignmentPattern[269,279]
          left: Identifier[269,270] name="a"
          right: BinaryExpression[273,279] operator="<"
            left: Identifier[273,275] name="of"
            right: Identifier[278,279] name="b"
        params[1]: AssignmentPattern[281,291]
          left: Identifier[281,282] name="c"
          right: BinaryExpression[285,291] operator=">"
            left: Identifier[285,287] name="of"
            right: Identifier[290,291] name="d"
        returnType: TSTypeAnnotation[292,295]
          typeAnnotation: TSTypeReference[294,295]
            typeName: Identifier[294,295] name="e"
        body: Identifier[299,300] name="a"
  body[5]: VariableDeclaration[302,351] kind="const"
    declarations: VariableDeclarator[308,350]
      id: Identifier[308,313] name="named"
      init: ArrowFunctionExpression[316,350] expression
        params: AssignmentPattern[317,341]
          left: Identifier[317,318] name="a"
          right: BinaryExpression[321,341] operator="<"
            left: BinaryExpression[321,331] operator=">"
              left: BinaryExpression[321,327] operator="<"
                left: Identifier[321,323] name="of"
                right: Identifier[326,327] name="b"
              right: Identifier[330,331] name="c"
            right: Literal[334,341] raw="/b>[(]/"
        returnType: TSTypeAnnotation[342,345]
          typeAnnotation: TSTypeReference[344,345]
            typeName: Identifier[344,345] name="d"
        body: Identifier[349,350] name="a"
  body[6]: VariableDeclaration[352,438] kind="const"
    declarations: VariableDeclarator[358,437]
      id: Identifier[358,366] name="property"
      init: ArrowFunctionExpression[369,437] expression
        params[0]: AssignmentPattern[370,396]
          left: Identifier[370,371] name="a"
          right: BinaryExpression[374,396] operator="<"
            left: BinaryExpression[374,386] operator=">"
              left: BinaryExpression[374,382] operator="<"
                left: MemberExpression[374,378]
                  object: Identifier[374,375] name="b"
                  property: Identifier[376,378] name="of"
                right: Identifier[381,382] name="c"
              right: Identifier[385,386] name="d"
            right: Literal[389,396] raw="/c>[(]/"
        params[1]: AssignmentPattern[398,428]
          left: Identifier[398,399] name="e"
          right: BinaryExpression[402,428] operator="<"
            left: BinaryExpression[402,418] operator=">"
              left: BinaryExpression[402,414] operator="<"
                left: ChainExpression[402,410]
                  expression: MemberExpression[402,410] optional
                    object: Identifier[402,403] name="b"
                    property: Identifier[405,410] name="await"
                right: Identifier[413,414] name="c"
              right: Identifier[417,418] name="d"
            right: Literal[421,428] raw="/c>[(]/"
        returnType: TSTypeAnnotation[429,432]
          typeAnnotation: TSTypeReference[431,432]
            typeName: Identifier[431,432] name="f"
        body: Identifier[436,437] name="a"
  body[7]: VariableDeclaration[439,500] kind="const"
    declarations: VariableDeclarator[445,499]
      id: Identifier[445,451] name="spread"
      init: ArrowFunctionExpression[454,499] expression
        params: AssignmentPattern[455,490]
          left: Identifier[455,456] name="a"
          right: ArrowFunctionExpression[459,490] expression async
            body: ArrayExpression[471,490]
              elements: SpreadElement[472,489]
                argument: AwaitExpression[475,489]
                  argument: JSXElement[481,489]
                    openingElement: JSXOpeningElement[481,484]
                      name: JSXIdentifier[482,483] name="b"
                    children: JSXText[484,485] value="'" raw="'"
                    closingElement: JSXClosingElement[485,489]
                      name: JSXIdentifier[487,488] name="b"
        returnType: TSTypeAnnotation[491,494]
          typeAnnotation: TSTypeReference[493,494]
            typeName: Identifier[493,494] name="c"
        body: Identifier[498,499] name="a"
  body[8]: VariableDeclaration[501,605] kind="const"
    declarations: VariableDeclarator[507,604]
      id: Identifier[507,516] name="generator"
      init: FunctionExpression[520,603] generator
        body: BlockStatement[533,603]
          body: VariableDeclaration[536,601] kind="const"
            declarations: VariableDeclarator[542,600]
              id: Identifier[542,547] name="inner"
              init: ArrowFunctionExpression[550,600] expression
                params: AssignmentPattern[551,591]
                  left: Identifier[551,552] name="a"
                  right: JSXElement[555,591]
                    openingElement: JSXOpeningElement[555,558]
                      name: JSXIdentifier[556,557] name="b"
                    children: JSXExpressionContainer[558,587]
                      expression: FunctionExpression[559,586] generator
                        body: BlockStatement[572,586]
                          body: ExpressionStatement[574,584]
                            expression: YieldExpression[574,583]
                              argument: Literal[580,583] raw="/'/"
                    closingElement: JSXClosingElement[587,591]
                      name: JSXIdentifier[589,590] name="b"
                returnType: TSTypeAnnotation[592,595]
                  typeAnnotation: TSTypeReference[594,595]
                    typeName: Identifier[594,595] name="c"
                body: Identifier[599,600] name="a"
```

## prints {"mode":"beautify"}: code

```
const awaited = (a = async () => await (<b>'</b>)): c => a;
const body = d ? (a): c => async () => await (<b>:</b>) : e;
const each = (
  a = () => {
    for (const b of <c>'</c>) d(b);
  },
): c => a;
const yielded = (
  a = function* () {
    yield <b>'</b>;
  },
): c => a;
const compared = (a = of < b, c = of > d): e => a;
const named = (a = (of < b) > c < /b>[(]/): d => a;
const property = (
  a = (b.of < c) > d < /c>[(]/,
  e = (b?.await < c) > d < /c>[(]/,
): f => a;
const spread = (a = async () => [...await (<b>'</b>)]): c => a;
const generator = function* () {
  const inner = (
    a = (
      <b>
        {function* () {
          yield /'/;
        }}
      </b>
    ),
  ): c => a;
};
```

## prints {"mode":"minify"}: code

```
const awaited=(a=async()=>await(<b>'</b>)):c=>a;const body=d?(a):c=>async()=>await(<b>:</b>):e;const each=(a=()=>{for(const b of<c>'</c>)d(b)}):c=>a;const yielded=(a=function*(){yield<b>'</b>}):c=>a;const compared=(a=of<b,c=of>d):e=>a;const named=(a=(of<b)>c< /b>[(]/):d=>a;const property=(a=(b.of<c)>d< /c>[(]/,e=(b?.await<c)>d< /c>[(]/):f=>a;const spread=(a=async()=>[...await(<b>'</b>)]):c=>a;const generator=function*(){const inner=(a=<b>{function*(){yield/'/}}</b>):c=>a};
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
import { jsx as _jsx } from "react/jsx-runtime";
const awaited = (
  a = async () => await /*#__PURE__*/_jsx("b", { children: "'" }),
): c => a;
const body =
  d ? (a): c => async () => await /*#__PURE__*/_jsx("b", { children: ":" }) : e;
const each = (
  a = () => {
    for (const b of /*#__PURE__*/_jsx("c", { children: "'" })) d(b);
  },
): c => a;
const yielded = (
  a = function* () {
    yield /*#__PURE__*/_jsx("b", { children: "'" });
  },
): c => a;
const compared = (a = of < b, c = of > d): e => a;
const named = (a = (of < b) > c < /b>[(]/): d => a;
const property = (
  a = (b.of < c) > d < /c>[(]/,
  e = (b?.await < c) > d < /c>[(]/,
): f => a;
const spread = (
  a = async () => [...await /*#__PURE__*/_jsx("b", { children: "'" })],
): c => a;
const generator = function* () {
  const inner = (
    a =
      /*#__PURE__*/_jsx("b", {
        children: function* () {
          yield /'/;
        },
      }),
  ): c => a;
};
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
const awaited=(a=async()=>await/*#__PURE__*/React.createElement("b",null,"'")):c=>a;const body=d?(a):c=>async()=>await/*#__PURE__*/React.createElement("b",null,":"):e;const each=(a=()=>{for(const b of/*#__PURE__*/React.createElement("c",null,"'"))d(b)}):c=>a;const yielded=(a=function*(){yield/*#__PURE__*/React.createElement("b",null,"'")}):c=>a;const compared=(a=of<b,c=of>d):e=>a;const named=(a=(of<b)>c< /b>[(]/):d=>a;const property=(a=(b.of<c)>d< /c>[(]/,e=(b?.await<c)>d< /c>[(]/):f=>a;const spread=(a=async()=>[...await/*#__PURE__*/React.createElement("b",null,"'")]):c=>a;const generator=function*(){const inner=(a=/*#__PURE__*/React.createElement("b",null,function*(){yield/'/})):c=>a};
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
import{jsxDEV as _jsxDEV}from"react/jsx-dev-runtime";const awaited=(a=async()=>await/*#__PURE__*/_jsxDEV("b",{children:"'"},void 0,false)):c=>a;const body=d?(a):c=>async()=>await/*#__PURE__*/_jsxDEV("b",{children:":"},void 0,false):e;const each=(a=()=>{for(const b of/*#__PURE__*/_jsxDEV("c",{children:"'"},void 0,false))d(b)}):c=>a;const yielded=(a=function*(){yield/*#__PURE__*/_jsxDEV("b",{children:"'"},void 0,false)}):c=>a;const compared=(a=of<b,c=of>d):e=>a;const named=(a=(of<b)>c< /b>[(]/):d=>a;const property=(a=(b.of<c)>d< /c>[(]/,e=(b?.await<c)>d< /c>[(]/):f=>a;const spread=(a=async()=>[...await/*#__PURE__*/_jsxDEV("b",{children:"'"},void 0,false)]):c=>a;const generator=function*(){const inner=(a=/*#__PURE__*/_jsxDEV("b",{children:function*(){yield/'/}},void 0,false)):c=>a};
```
