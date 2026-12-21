## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] for[13,16] ([16,17] var[17,20] name[21,22] ,[22,23] name[23,24] =[24,25] num[25,26] ;[26,27] ;[27,28] )[28,29] ;[29,30] }[30,31] function[31,39] name[40,41] ([41,42] )[42,43] {[43,44] for[44,47] ([47,48] name[48,51] name[52,53] =[53,54] num[54,55] ,[55,56] name[56,57] =[57,58] name[58,59] ([59,60] )[60,61] ;[61,62] ;[62,63] )[63,64] name[64,65] ([65,66] name[66,67] )[67,68] }[68,69] function[69,77] name[78,79] ([79,80] )[80,81] {[81,82] for[82,85] ([85,86] name[86,89] name[90,91] =[91,92] num[92,94] ,[94,95] name[95,96] =[96,97] num[97,98] ;[98,99] name[99,100] </>/<=/>=[100,101] name[101,102] ;[102,103] name[103,104] ++/--[104,106] )[106,107] name[107,108] ([108,109] name[109,110] )[110,111] }[111,112] name[112,113] ([113,114] name[114,115] ,[115,116] name[116,117] ,[117,118] name[118,119] )[119,120] end=120
```

## parses: tree

```
Program[0,120] sourceType="module"
  body[0]: FunctionDeclaration[0,31]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,31]
      body: ForStatement[13,30]
        init: VariableDeclaration[17,26] kind="var"
          declarations[0]: VariableDeclarator[21,22]
            id: Identifier[21,22] name="a"
          declarations[1]: VariableDeclarator[23,26]
            id: Identifier[23,24] name="b"
            init: Literal[25,26] value=1 raw="1"
        body: EmptyStatement[29,30]
  body[1]: FunctionDeclaration[31,69]
    id: Identifier[40,41] name="g"
    body: BlockStatement[43,69]
      body: ForStatement[44,68]
        init: VariableDeclaration[48,61] kind="let"
          declarations[0]: VariableDeclarator[52,55]
            id: Identifier[52,53] name="i"
            init: Literal[54,55] value=0 raw="0"
          declarations[1]: VariableDeclarator[56,61]
            id: Identifier[56,57] name="n"
            init: CallExpression[58,61]
              callee: Identifier[58,59] name="h"
        body: ExpressionStatement[64,68]
          expression: CallExpression[64,68]
            callee: Identifier[64,65] name="k"
            arguments: Identifier[66,67] name="i"
  body[2]: FunctionDeclaration[69,112]
    id: Identifier[78,79] name="m"
    body: BlockStatement[81,112]
      body: ForStatement[82,111]
        init: VariableDeclaration[86,98] kind="let"
          declarations[0]: VariableDeclarator[90,94]
            id: Identifier[90,91] name="c"
            init: Literal[92,94] value=32 raw="32"
          declarations[1]: VariableDeclarator[95,98]
            id: Identifier[95,96] name="d"
            init: Literal[97,98] value=0 raw="0"
        test: BinaryExpression[99,102] operator="<"
          left: Identifier[99,100] name="d"
          right: Identifier[101,102] name="c"
        update: UpdateExpression[103,106] operator="++"
          argument: Identifier[103,104] name="d"
        body: ExpressionStatement[107,111]
          expression: CallExpression[107,111]
            callee: Identifier[107,108] name="k"
            arguments: Identifier[109,110] name="d"
  body[3]: ExpressionStatement[112,120]
    expression: CallExpression[112,120]
      callee: Identifier[112,113] name="k"
      arguments[0]: Identifier[114,115] name="f"
      arguments[1]: Identifier[116,117] name="g"
      arguments[2]: Identifier[118,119] name="m"
```

## prints {"mode":"beautify"}: code

```
function f() {
  for (var a, b = 1; ;) ;
}
function g() {
  for (let i = 0, n = h(); ;) k(i);
}
function m() {
  for (let c = 32, d = 0; d < c; d++) k(d);
}
k(f, g, m);
```

## prints {"mode":"minify"}: code

```
function f(){for(var a,b=1;;);}function g(){for(let i=0,n=h();;)k(i)}function m(){for(let c=32,d=0;d<c;d++)k(d)}k(f,g,m);
```

## prints {"mode":"copy"}: code

```
function f(){for(var a,b=1;;);}function g(){for(let i=0,n=h();;)k(i)}function m(){for(let c=32,d=0;d<c;d++)k(d)}k(f,g,m)
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(){for(;;);}function g(){for(let i=0,n=h();;)k(i)}function m(){for(let c=32,d=0;d<c;d++)k(d)}k(f,g,m);
```
