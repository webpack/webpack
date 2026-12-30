## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] var[16,19] name[20,21] =[21,22] name[22,23] ||[23,25] name[25,26] ;[26,27] return[27,33] name[34,35] ??[35,37] num[37,38] }[38,39] function[39,47] name[48,49] ([49,50] name[50,51] ,[51,52] name[52,53] )[53,54] {[54,55] var[55,58] name[59,60] =[60,61] name[61,62] +/-[62,63] name[63,64] ,[64,65] name[65,66] ;[66,67] name[67,68] =[68,69] name[69,70] ;[70,71] return[71,77] name[78,79] }[79,80] end=80
```

## parses: tree

```
Program[0,80] sourceType="module"
  body[0]: FunctionDeclaration[0,39]
    id: Identifier[9,10] name="u"
    params[0]: Identifier[11,12] name="b"
    params[1]: Identifier[13,14] name="c"
    body: BlockStatement[15,39]
      body[0]: VariableDeclaration[16,27] kind="var"
        declarations: VariableDeclarator[20,26]
          id: Identifier[20,21] name="j"
          init: LogicalExpression[22,26] operator="||"
            left: Identifier[22,23] name="b"
            right: Identifier[25,26] name="c"
      body[1]: ReturnStatement[27,38]
        argument: LogicalExpression[34,38] operator="??"
          left: Identifier[34,35] name="j"
          right: Literal[37,38] value=1 raw="1"
  body[1]: FunctionDeclaration[39,80]
    id: Identifier[48,49] name="z"
    params[0]: Identifier[50,51] name="b"
    params[1]: Identifier[52,53] name="c"
    body: BlockStatement[54,80]
      body[0]: VariableDeclaration[55,67] kind="var"
        declarations[0]: VariableDeclarator[59,64]
          id: Identifier[59,60] name="j"
          init: BinaryExpression[61,64] operator="+"
            left: Identifier[61,62] name="b"
            right: Identifier[63,64] name="c"
        declarations[1]: VariableDeclarator[65,66]
          id: Identifier[65,66] name="k"
      body[1]: ExpressionStatement[67,71]
        expression: AssignmentExpression[67,70] operator="="
          left: Identifier[67,68] name="k"
          right: Identifier[69,70] name="j"
      body[2]: ReturnStatement[71,79]
        argument: Identifier[78,79] name="k"
```

## prints {"mode":"beautify"}: code

```
function u(b, c) {
  var j = b || c;
  return j ?? 1;
}
function z(b, c) {
  var j = b + c, k;
  k = j;
  return k;
}
```

## prints {"mode":"minify"}: code

```
function u(b,c){var j=b||c;return j??1}function z(b,c){var j=b+c,k;k=j;return k}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function u(c,n){return(c||n)??1}function z(c,n){return c+n}
```

## prints {"mode":"copy"}: code

```
function u(b,c){var j=b||c;return j??1}function z(b,c){var j=b+c,k;k=j;return k}
```
