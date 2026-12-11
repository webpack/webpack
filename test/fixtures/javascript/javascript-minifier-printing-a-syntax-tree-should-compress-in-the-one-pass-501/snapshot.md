## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,18] =[18,19] name[19,20] ([20,21] )[21,22] ;[22,23] var[23,26] name[27,28] ,[28,29] name[29,30] =[30,31] num[31,32] ;[32,33] for[33,36] ([36,37] ;[37,38] name[38,39] </>/<=/>=[39,40] num[40,41] ;[41,42] ++/--[42,44] name[44,45] )[45,46] name[46,47] =[47,48] name[48,49] ([49,50] name[50,51] )[51,52] ;[52,53] return[53,59] name[60,61] +/-[61,62] name[62,63] +/-[63,64] name[64,65] }[65,66] end=66
```

## parses: tree

```
Program[0,66] sourceType="module"
  body: FunctionDeclaration[0,66]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,66]
      body[0]: VariableDeclaration[13,23] kind="var"
        declarations: VariableDeclarator[17,22]
          id: Identifier[17,18] name="t"
          init: CallExpression[19,22]
            callee: Identifier[19,20] name="g"
      body[1]: VariableDeclaration[23,33] kind="var"
        declarations[0]: VariableDeclarator[27,28]
          id: Identifier[27,28] name="e"
        declarations[1]: VariableDeclarator[29,32]
          id: Identifier[29,30] name="h"
          init: Literal[31,32] value=0 raw="0"
      body[2]: ForStatement[33,53]
        test: BinaryExpression[38,41] operator="<"
          left: Identifier[38,39] name="h"
          right: Literal[40,41] value=1 raw="1"
        update: UpdateExpression[42,45] prefix operator="++"
          argument: Identifier[44,45] name="h"
        body: ExpressionStatement[46,53]
          expression: AssignmentExpression[46,52] operator="="
            left: Identifier[46,47] name="e"
            right: CallExpression[48,52]
              callee: Identifier[48,49] name="k"
              arguments: Identifier[50,51] name="e"
      body[3]: ReturnStatement[53,65]
        argument: BinaryExpression[60,65] operator="+"
          left: BinaryExpression[60,63] operator="+"
            left: Identifier[60,61] name="t"
            right: Identifier[62,63] name="e"
          right: Identifier[64,65] name="t"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var t = g();
  var e, h = 0;
  for (;h < 1; ++h) e = k(e);
  return t + e + t;
}
```

## prints {"mode":"minify"}: code

```
function f(){var t=g();var e,h=0;for(;h<1;++h)e=k(e);return t+e+t}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){for(var e=g(),r,t=0;t<1;++t)r=k(r);return e+r+e}
```

## prints {"mode":"copy"}: code

```
function f(){var t=g();var e,h=0;for(;h<1;++h)e=k(e);return t+e+t}
```
