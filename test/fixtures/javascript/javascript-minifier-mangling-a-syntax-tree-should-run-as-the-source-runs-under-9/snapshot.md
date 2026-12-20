## tokenizes: tokens

```
name[0,6] =[7,8] ([9,10] function[10,18] ([19,20] name[20,21] )[21,22] {[23,24] var[25,28] name[29,30] =[31,32] num[33,34] ;[34,35] for[36,39] ([40,41] name[41,44] name[45,46] =[47,48] num[49,50] ;[50,51] name[52,53] </>/<=/>=[54,55] num[56,57] ;[57,58] name[59,60] ++/--[60,62] )[62,63] name[64,65] _=[66,68] name[69,70] ;[70,71] for[72,75] ([76,77] const[77,82] name[83,84] name[85,87] [[88,89] num[89,90] ,[90,91] num[92,93] ][93,94] )[94,95] name[96,97] _=[98,100] name[101,102] ;[102,103] for[104,107] ([108,109] name[109,112] name[113,114] in[115,117] {[118,119] name[120,121] :[121,122] num[123,124] }[125,126] )[126,127] name[128,129] _=[130,132] name[133,134] ;[134,135] return[136,142] name[143,144] +/-[145,146] name[147,148] }[149,150] )[150,151] ([151,152] num[152,154] )[154,155] ;[155,156] end=156
```

## parses: tree

```
Program[0,156] sourceType="module"
  body: ExpressionStatement[0,156]
    expression: AssignmentExpression[0,155] operator="="
      left: Identifier[0,6] name="result"
      right: CallExpression[9,155]
        callee: FunctionExpression[10,150]
          params: Identifier[20,21] name="a"
          body: BlockStatement[23,150]
            body[0]: VariableDeclaration[25,35] kind="var"
              declarations: VariableDeclarator[29,34]
                id: Identifier[29,30] name="s"
                init: Literal[33,34] value=0 raw="0"
            body[1]: ForStatement[36,71]
              init: VariableDeclaration[41,50] kind="let"
                declarations: VariableDeclarator[45,50]
                  id: Identifier[45,46] name="a"
                  init: Literal[49,50] value=0 raw="0"
              test: BinaryExpression[52,57] operator="<"
                left: Identifier[52,53] name="a"
                right: Literal[56,57] value=3 raw="3"
              update: UpdateExpression[59,62] operator="++"
                argument: Identifier[59,60] name="a"
              body: ExpressionStatement[64,71]
                expression: AssignmentExpression[64,70] operator="+="
                  left: Identifier[64,65] name="s"
                  right: Identifier[69,70] name="a"
            body[2]: ForOfStatement[72,103]
              left: VariableDeclaration[77,84] kind="const"
                declarations: VariableDeclarator[83,84]
                  id: Identifier[83,84] name="k"
              right: ArrayExpression[88,94]
                elements[0]: Literal[89,90] value=1 raw="1"
                elements[1]: Literal[92,93] value=2 raw="2"
              body: ExpressionStatement[96,103]
                expression: AssignmentExpression[96,102] operator="+="
                  left: Identifier[96,97] name="s"
                  right: Identifier[101,102] name="k"
            body[3]: ForInStatement[104,135]
              left: VariableDeclaration[109,114] kind="let"
                declarations: VariableDeclarator[113,114]
                  id: Identifier[113,114] name="p"
              right: ObjectExpression[118,126]
                properties: Property[120,124] kind="init"
                  key: Identifier[120,121] name="x"
                  value: Literal[123,124] value=1 raw="1"
              body: ExpressionStatement[128,135]
                expression: AssignmentExpression[128,134] operator="+="
                  left: Identifier[128,129] name="s"
                  right: Identifier[133,134] name="p"
            body[4]: ReturnStatement[136,148]
              argument: BinaryExpression[143,148] operator="+"
                left: Identifier[143,144] name="s"
                right: Identifier[147,148] name="a"
        arguments: Literal[152,154] value=10 raw="10"
```

## prints {"mode":"beautify"}: code

```
result =
  function (a) {
    var s = 0;
    for (let a = 0; a < 3; a++) s += a;
    for (const k of [1, 2]) s += k;
    for (let p in { x: 1 }) s += p;
    return s + a;
  }(10);
```

## prints {"mode":"minify"}: code

```
result=function(a){var s=0;for(let a=0;a<3;a++)s+=a;for(const k of[1,2])s+=k;for(let p in{x:1})s+=p;return s+a}(10);
```

## prints {"mode":"minify","compress":{},"mangle":{},"ie8":true}: code

```
result=function(){var r=0;for(let a=0;a<3;a++)r+=a;for(let a of[1,2])r+=a;for(let a in{x:1})r+=a;return r+10}();
```

## prints {"mode":"minify","compress":{},"mangle":{},"safari10":true}: code

```
result=function(){var r=0;for(let s=0;s<3;s++)r+=s;for(let s of[1,2])r+=s;for(let s in{x:1})r+=s;return r+10}();
```

## prints {"mode":"minify","compress":{},"mangle":{"ie8":true,"safari10":true}}: code

```
result=function(){var r=0;for(let s=0;s<3;s++)r+=s;for(let s of[1,2])r+=s;for(let s in{x:1})r+=s;return r+10}();
```

## prints {"mode":"copy"}: code

```
result = (function (a) { var s = 0; for (let a = 0; a < 3; a++) s += a; for (const k of [1, 2]) s += k; for (let p in { x: 1 }) s += p; return s + a })(10);
```
