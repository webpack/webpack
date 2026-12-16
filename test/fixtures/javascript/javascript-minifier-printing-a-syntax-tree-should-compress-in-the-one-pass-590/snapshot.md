## tokenizes: tokens

```
name[0,1] ||[1,3] num[3,4] ;[4,5] name[5,6] &&[6,8] num[8,9] ;[9,10] name[10,11] ??[11,13] num[13,14] ;[14,15] name[15,16] ([16,17] )[17,18] ||[18,20] num[20,21] ,[21,22] name[22,23] ([23,24] )[24,25] ;[25,26] name[26,27] =[27,28] name[28,29] ||[29,31] num[31,32] ;[32,33] ([33,34] name[34,35] ,[35,36] name[36,37] )[37,38] ||[38,40] num[40,41] ;[41,42] ([42,43] function[43,51] ([51,52] )[52,53] {[53,54] }[54,55] )[55,56] ||[56,58] num[58,59] ;[59,60] name[60,61] ([61,62] )[62,63] ||[63,65] name[65,66] ||[66,68] num[68,69] ;[69,70] ([70,71] function[71,79] ([79,80] )[80,81] {[81,82] }[82,83] )[83,84] .[84,85] name[85,89] ([89,90] )[90,91] ||[91,93] num[93,94] end=94
```

## parses: tree

```
Program[0,94] sourceType="module"
  body[0]: ExpressionStatement[0,5]
    expression: LogicalExpression[0,4] operator="||"
      left: Identifier[0,1] name="a"
      right: Literal[3,4] value=0 raw="0"
  body[1]: ExpressionStatement[5,10]
    expression: LogicalExpression[5,9] operator="&&"
      left: Identifier[5,6] name="a"
      right: Literal[8,9] value=0 raw="0"
  body[2]: ExpressionStatement[10,15]
    expression: LogicalExpression[10,14] operator="??"
      left: Identifier[10,11] name="a"
      right: Literal[13,14] value=0 raw="0"
  body[3]: ExpressionStatement[15,26]
    expression: SequenceExpression[15,25]
      expressions[0]: LogicalExpression[15,21] operator="||"
        left: CallExpression[15,18]
          callee: Identifier[15,16] name="f"
        right: Literal[20,21] value=1 raw="1"
      expressions[1]: CallExpression[22,25]
        callee: Identifier[22,23] name="g"
  body[4]: ExpressionStatement[26,33]
    expression: AssignmentExpression[26,32] operator="="
      left: Identifier[26,27] name="x"
      right: LogicalExpression[28,32] operator="||"
        left: Identifier[28,29] name="a"
        right: Literal[31,32] value=0 raw="0"
  body[5]: ExpressionStatement[33,42]
    expression: LogicalExpression[33,41] operator="||"
      left: SequenceExpression[34,37]
        expressions[0]: Identifier[34,35] name="a"
        expressions[1]: Identifier[36,37] name="b"
      right: Literal[40,41] value=0 raw="0"
  body[6]: ExpressionStatement[42,60]
    expression: LogicalExpression[42,59] operator="||"
      left: FunctionExpression[43,55]
        body: BlockStatement[53,55]
      right: Literal[58,59] value=0 raw="0"
  body[7]: ExpressionStatement[60,70]
    expression: LogicalExpression[60,69] operator="||"
      left: LogicalExpression[60,66] operator="||"
        left: CallExpression[60,63]
          callee: Identifier[60,61] name="a"
        right: Identifier[65,66] name="b"
      right: Literal[68,69] value=0 raw="0"
  body[8]: ExpressionStatement[70,94]
    expression: LogicalExpression[70,94] operator="||"
      left: CallExpression[70,91]
        callee: MemberExpression[70,89]
          object: FunctionExpression[71,83]
            body: BlockStatement[81,83]
          property: Identifier[85,89] name="call"
      right: Literal[93,94] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
a || 0;
a && 0;
a ?? 0;
f() || 1, g();
x = a || 0;
(a, b) || 0;
(function () {}) || 0;
a() || b || 0;
(function () {}).call() || 0;
```

## prints {"mode":"minify"}: code

```
a||0;a&&0;a??0;f()||1,g();x=a||0;(a,b)||0;(function(){})||0;a()||b||0;(function(){}).call()||0;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
a,a,a,f(),g(),x=a||0,a,b,a()||b,function(){}.call();
```

## prints {"mode":"copy"}: code

```
a||0;a&&0;a??0;f()||1,g();x=a||0;(a,b)||0;(function(){})||0;a()||b||0;(function(){}).call()||0
```
