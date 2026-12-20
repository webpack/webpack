## tokenizes: tokens

```
num[0,1] ||[1,3] ([3,4] function[4,12] ([12,13] )[13,14] {[14,15] }[15,16] )[16,17] .[17,18] name[18,19] ([19,20] )[20,21] ;[21,22] name[22,23] =[23,24] ([24,25] [[25,26] ][26,27] ?[27,28] num[28,29] :[29,30] num[30,31] )[31,32] ||[32,34] num[34,35] ;[35,36] name[36,37] =[37,38] ([38,39] name[39,40] ?[40,41] num[41,42] :[42,43] num[43,44] )[44,45] ||[45,47] num[47,48] ;[48,49] name[49,50] =[50,51] name[51,52] +/-[52,53] ([53,54] num[54,55] ?[55,56] name[56,57] :[57,58] num[58,59] )[59,60] ;[60,61] ([61,62] name[62,63] ?[63,64] num[64,65] :[65,66] num[66,67] )[67,68] &&[68,70] name[70,71] ([71,72] )[72,73] ;[73,74] num[74,75] &&[75,77] ([77,78] name[78,79] ([79,80] )[80,81] ,[81,82] name[82,83] ([83,84] )[84,85] )[85,86] end=86
```

## parses: tree

```
Program[0,86] sourceType="module"
  body[0]: ExpressionStatement[0,22]
    expression: LogicalExpression[0,21] operator="||"
      left: Literal[0,1] value=0 raw="0"
      right: CallExpression[3,21]
        callee: MemberExpression[3,19]
          object: FunctionExpression[4,16]
            body: BlockStatement[14,16]
          property: Identifier[18,19] name="i"
  body[1]: ExpressionStatement[22,36]
    expression: AssignmentExpression[22,35] operator="="
      left: Identifier[22,23] name="x"
      right: LogicalExpression[24,35] operator="||"
        left: ConditionalExpression[25,31]
          test: ArrayExpression[25,27]
          consequent: Literal[28,29] value=1 raw="1"
          alternate: Literal[30,31] value=0 raw="0"
        right: Literal[34,35] value=2 raw="2"
  body[2]: ExpressionStatement[36,49]
    expression: AssignmentExpression[36,48] operator="="
      left: Identifier[36,37] name="y"
      right: LogicalExpression[38,48] operator="||"
        left: ConditionalExpression[39,44]
          test: Identifier[39,40] name="a"
          consequent: Literal[41,42] value=1 raw="1"
          alternate: Literal[43,44] value=1 raw="1"
        right: Literal[47,48] value=2 raw="2"
  body[3]: ExpressionStatement[49,61]
    expression: AssignmentExpression[49,60] operator="="
      left: Identifier[49,50] name="z"
      right: BinaryExpression[51,60] operator="-"
        left: Identifier[51,52] name="b"
        right: ConditionalExpression[54,59]
          test: Literal[54,55] value=0 raw="0"
          consequent: Identifier[56,57] name="c"
          alternate: Literal[58,59] value=1 raw="1"
  body[4]: ExpressionStatement[61,74]
    expression: LogicalExpression[61,73] operator="&&"
      left: ConditionalExpression[62,67]
        test: Identifier[62,63] name="d"
        consequent: Literal[64,65] value=0 raw="0"
        alternate: Literal[66,67] value=0 raw="0"
      right: CallExpression[70,73]
        callee: Identifier[70,71] name="f"
  body[5]: ExpressionStatement[74,86]
    expression: LogicalExpression[74,86] operator="&&"
      left: Literal[74,75] value=1 raw="1"
      right: SequenceExpression[78,85]
        expressions[0]: CallExpression[78,81]
          callee: Identifier[78,79] name="g"
        expressions[1]: CallExpression[82,85]
          callee: Identifier[82,83] name="h"
```

## prints {"mode":"beautify"}: code

```
0 || function () {}.i();
x = ([] ? 1 : 0) || 2;
y = (a ? 1 : 1) || 2;
z = b - (0 ? c : 1);
(d ? 0 : 0) && f();
1 && (g(), h());
```

## prints {"mode":"minify"}: code

```
0||function(){}.i();x=([]?1:0)||2;y=(a?1:1)||2;z=b-(0?c:1);(d?0:0)&&f();1&&(g(),h());
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
(function(){}).i();x=1,y=(a,1),z=b-1,d,g(),h();
```

## prints {"mode":"copy"}: code

```
0||(function(){}).i();x=([]?1:0)||2;y=(a?1:1)||2;z=b-(0?c:1);(d?0:0)&&f();1&&(g(),h())
```
