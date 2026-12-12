## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[15,18] name[19,20] ;[20,21] for[22,25] ([26,27] ;[27,28] name[29,30] ([30,31] )[31,32] ;[32,33] )[34,35] name[36,37] =[38,39] num[40,41] ;[41,42] }[43,44] for[45,48] ([49,50] name[50,53] name[54,55] ;[55,56] name[57,58] ([58,59] )[59,60] ;[60,61] )[62,63] name[64,65] =[66,67] name[68,69] ([69,70] )[70,71] ;[71,72] while[73,78] ([79,80] name[80,81] ([81,82] )[82,83] )[83,84] num[85,86] ;[86,87] for[88,91] ([92,93] name[93,94] in[95,97] name[98,99] )[99,100] num[101,102] ;[102,103] for[104,107] ([108,109] ;[109,110] name[111,112] ([112,113] )[113,114] ;[114,115] )[116,117] name[118,119] ;[119,120] end=121
```

## parses: tree

```
Program[0,121] sourceType="module"
  body[0]: FunctionDeclaration[0,44]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,44]
      body[0]: VariableDeclaration[15,21] kind="let"
        declarations: VariableDeclarator[19,20]
          id: Identifier[19,20] name="i"
      body[1]: ForStatement[22,42]
        test: CallExpression[29,32]
          callee: Identifier[29,30] name="g"
        body: ExpressionStatement[36,42]
          expression: AssignmentExpression[36,41] operator="="
            left: Identifier[36,37] name="i"
            right: Literal[40,41] value=0 raw="0"
  body[1]: ForStatement[45,72]
    init: VariableDeclaration[50,55] kind="let"
      declarations: VariableDeclarator[54,55]
        id: Identifier[54,55] name="j"
    test: CallExpression[57,60]
      callee: Identifier[57,58] name="g"
    body: ExpressionStatement[64,72]
      expression: AssignmentExpression[64,71] operator="="
        left: Identifier[64,65] name="j"
        right: CallExpression[68,71]
          callee: Identifier[68,69] name="h"
  body[2]: WhileStatement[73,87]
    test: CallExpression[80,83]
      callee: Identifier[80,81] name="g"
    body: ExpressionStatement[85,87]
      expression: Literal[85,86] value=1 raw="1"
  body[3]: ForInStatement[88,103]
    left: Identifier[93,94] name="x"
    right: Identifier[98,99] name="y"
    body: ExpressionStatement[101,103]
      expression: Literal[101,102] value=2 raw="2"
  body[4]: ForStatement[104,120]
    test: CallExpression[111,114]
      callee: Identifier[111,112] name="g"
    body: ExpressionStatement[118,120]
      expression: Identifier[118,119] name="a"
```

## prints {"mode":"beautify"}: code

```
function f() {
  let i;
  for (;g();) i = 0;
}
for (let j; g();) j = h();
while (g()) 1;
for (x in y) 2;
for (;g();) a;
```

## prints {"mode":"minify"}: code

```
function f(){let i;for(;g();)i=0}for(let j;g();)j=h();while(g())1;for(x in y)2;for(;g();)a;
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
function f(){for(;g(););}for(;g();)h();while(g());for(x in y);for(;g();)a;
```

## prints {"mode":"copy"}: code

```
function f() { let i; for (; g(); ) i = 0; }
for (let j; g(); ) j = h();
while (g()) 1;
for (x in y) 2;
for (; g(); ) a;

```
