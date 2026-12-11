## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] )[15,16] {[16,17] const[18,23] name[24,25] =[26,27] num[28,29] ;[29,30] if[31,33] ([34,35] name[35,36] )[36,37] for[38,41] ([42,43] ;[43,44] ;[44,45] )[45,46] name[47,48] ([48,49] )[49,50] ;[50,51] else[52,56] name[57,58] ([58,59] )[59,60] ;[60,61] if[62,64] ([65,66] ([66,67] name[67,68] ([68,69] )[69,70] ,[70,71] name[72,73] )[73,74] )[74,75] name[76,77] ([77,78] )[78,79] ;[79,80] else[81,85] name[86,87] ([87,88] )[88,89] ;[89,90] if[91,93] ([94,95] num[95,96] )[96,97] {[98,99] name[100,103] name[104,105] =[106,107] ([108,109] )[109,110] =>[111,113] {[114,115] var[116,119] name[120,121] }[122,123] }[124,125] name[126,127] ([127,128] [[128,129] name[129,130] ?[131,132] name[133,134] :[135,136] num[137,138] ][138,139] )[139,140] }[141,142] end=142
```

## parses: tree

```
Program[0,142] sourceType="module"
  body: FunctionDeclaration[0,142]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[14,15] name="b"
    body: BlockStatement[16,142]
      body[0]: VariableDeclaration[18,30] kind="const"
        declarations: VariableDeclarator[24,29]
          id: Identifier[24,25] name="T"
          init: Literal[28,29] value=1 raw="1"
      body[1]: IfStatement[31,61]
        test: Identifier[35,36] name="a"
        consequent: ForStatement[38,51]
          body: ExpressionStatement[47,51]
            expression: CallExpression[47,50]
              callee: Identifier[47,48] name="g"
        alternate: ExpressionStatement[57,61]
          expression: CallExpression[57,60]
            callee: Identifier[57,58] name="y"
      body[2]: IfStatement[62,90]
        test: SequenceExpression[67,73]
          expressions[0]: CallExpression[67,70]
            callee: Identifier[67,68] name="h"
          expressions[1]: Identifier[72,73] name="b"
        consequent: ExpressionStatement[76,80]
          expression: CallExpression[76,79]
            callee: Identifier[76,77] name="x"
        alternate: ExpressionStatement[86,90]
          expression: CallExpression[86,89]
            callee: Identifier[86,87] name="y"
      body[3]: IfStatement[91,125]
        test: Literal[95,96] value=0 raw="0"
        consequent: BlockStatement[98,125]
          body: VariableDeclaration[100,123] kind="let"
            declarations: VariableDeclarator[104,123]
              id: Identifier[104,105] name="w"
              init: ArrowFunctionExpression[108,123]
                body: BlockStatement[114,123]
                  body: VariableDeclaration[116,121] kind="var"
                    declarations: VariableDeclarator[120,121]
                      id: Identifier[120,121] name="z"
      body[4]: ExpressionStatement[126,140]
        expression: CallExpression[126,140]
          callee: Identifier[126,127] name="g"
          arguments: ArrayExpression[128,139]
            elements: ConditionalExpression[129,138]
              test: Identifier[129,130] name="T"
              consequent: Identifier[133,134] name="a"
              alternate: Literal[137,138] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  const T = 1;
  if (a) for (;;) g(); else y();
  if (h(), b) x(); else y();
  if (0) {
    let w =
      () => {
        var z;
      };
  }
  g([T ? a : 2]);
}
```

## prints {"mode":"minify"}: code

```
function f(a,b){const T=1;if(a)for(;;)g();else y();if(h(),b)x();else y();if(0){let w=()=>{var z}}g([T?a:2])}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(f,e){if(f)for(;;)g();else y();h(),e?x():y(),g([f])}
```

## prints {"mode":"copy"}: code

```
function f(a, b){ const T = 1; if (a) for (;;) g(); else y(); if ((h(), b)) x(); else y(); if (0) { let w = () => { var z } } g([T ? a : 2]) }
```
