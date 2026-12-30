## tokenizes: tokens

```
name[0,6] =[7,8] ([9,10] function[10,18] ([19,20] )[20,21] {[22,23] var[24,27] name[28,31] =[32,33] [[34,35] ][35,36] ;[36,37] for[38,41] ([42,43] name[43,46] name[47,48] =[49,50] num[51,52] ;[52,53] name[54,55] </>/<=/>=[56,57] num[58,59] ;[59,60] name[61,62] ++/--[62,64] )[64,65] {[66,67] const[68,73] name[74,75] =[76,77] name[78,79] *[80,81] num[82,83] ;[83,84] name[85,88] .[88,89] name[89,93] ([93,94] ([94,95] )[95,96] =>[97,99] name[100,101] +/-[102,103] name[104,105] )[105,106] }[107,108] return[109,115] name[116,119] .[119,120] name[120,123] ([123,124] name[124,125] =>[126,128] name[129,130] ([130,131] )[131,132] )[132,133] .[133,134] name[134,138] ([138,139] )[139,140] }[141,142] )[142,143] ([143,144] )[144,145] ;[145,146] end=146
```

## parses: tree

```
Program[0,146] sourceType="module"
  body: ExpressionStatement[0,146]
    expression: AssignmentExpression[0,145] operator="="
      left: Identifier[0,6] name="result"
      right: CallExpression[9,145]
        callee: FunctionExpression[10,142]
          body: BlockStatement[22,142]
            body[0]: VariableDeclaration[24,37] kind="var"
              declarations: VariableDeclarator[28,36]
                id: Identifier[28,31] name="fns"
                init: ArrayExpression[34,36]
            body[1]: ForStatement[38,108]
              init: VariableDeclaration[43,52] kind="let"
                declarations: VariableDeclarator[47,52]
                  id: Identifier[47,48] name="i"
                  init: Literal[51,52] value=0 raw="0"
              test: BinaryExpression[54,59] operator="<"
                left: Identifier[54,55] name="i"
                right: Literal[58,59] value=3 raw="3"
              update: UpdateExpression[61,64] operator="++"
                argument: Identifier[61,62] name="i"
              body: BlockStatement[66,108]
                body[0]: VariableDeclaration[68,84] kind="const"
                  declarations: VariableDeclarator[74,83]
                    id: Identifier[74,75] name="j"
                    init: BinaryExpression[78,83] operator="*"
                      left: Identifier[78,79] name="i"
                      right: Literal[82,83] value=2 raw="2"
                body[1]: ExpressionStatement[85,106]
                  expression: CallExpression[85,106]
                    callee: MemberExpression[85,93]
                      object: Identifier[85,88] name="fns"
                      property: Identifier[89,93] name="push"
                    arguments: ArrowFunctionExpression[94,105] expression
                      body: BinaryExpression[100,105] operator="+"
                        left: Identifier[100,101] name="i"
                        right: Identifier[104,105] name="j"
            body[2]: ReturnStatement[109,140]
              argument: CallExpression[116,140]
                callee: MemberExpression[116,138]
                  object: CallExpression[116,133]
                    callee: MemberExpression[116,123]
                      object: Identifier[116,119] name="fns"
                      property: Identifier[120,123] name="map"
                    arguments: ArrowFunctionExpression[124,132] expression
                      params: Identifier[124,125] name="f"
                      body: CallExpression[129,132]
                        callee: Identifier[129,130] name="f"
                  property: Identifier[134,138] name="join"
```

## prints {"mode":"beautify"}: code

```
result =
  function () {
    var fns = [];
    for (let i = 0; i < 3; i++) {
      const j = i * 2;
      fns.push(() => i + j);
    }
    return fns.map((f) => f()).join();
  }();
```

## prints {"mode":"minify"}: code

```
result=function(){var fns=[];for(let i=0;i<3;i++){const j=i*2;fns.push(()=>i+j)}return fns.map(f=>f()).join()}();
```

## prints {"mode":"minify","compress":{},"mangle":{},"ie8":true}: code

```
result=function(){var n=[];for(let f=0;f<3;f++){let i=f*2;n.push(()=>f+i)}return n.map(n=>n()).join()}();
```

## prints {"mode":"minify","compress":{},"mangle":{},"safari10":true}: code

```
result=function(){var n=[];for(let f=0;f<3;f++){let i=f*2;n.push(()=>f+i)}return n.map(n=>n()).join()}();
```

## prints {"mode":"minify","compress":{},"mangle":{"ie8":true,"safari10":true}}: code

```
result=function(){var n=[];for(let f=0;f<3;f++){let i=f*2;n.push(()=>f+i)}return n.map(n=>n()).join()}();
```

## prints {"mode":"copy"}: code

```
result = (function () { var fns = []; for (let i = 0; i < 3; i++) { const j = i * 2; fns.push(() => i + j) } return fns.map(f => f()).join() })();
```
