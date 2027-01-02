## tokenizes: tokens

```
+/-[0,1] ([1,2] name[2,3] ([3,4] )[4,5] ,[5,6] name[6,7] )[7,8] ;[8,9] !/~[9,10] ([10,11] name[11,12] ([12,13] )[13,14] ,[14,15] name[15,16] ,[16,17] name[17,18] )[18,19] ;[19,20] +/-[20,21] ([21,22] name[22,23] ([23,24] )[24,25] ,[25,26] num[26,27] )[27,28] ;[28,29] +/-[29,30] ([30,31] name[31,32] ([32,33] )[33,34] ,[34,35] +/-[35,36] name[36,37] )[37,38] ;[38,39] name[39,40] =[40,41] +/-[41,42] ([42,43] name[43,44] ([44,45] )[45,46] ,[46,47] name[47,48] )[48,49] ;[49,50] +/-[50,51] ([51,52] {[52,53] [[53,54] name[54,55] ([55,56] )[56,57] ][57,58] :[58,59] num[59,60] }[60,61] ,[61,62] name[62,63] ([63,64] )[64,65] )[65,66] ;[66,67] name[67,72] function[73,81] name[82,83] ([83,84] )[84,85] {[85,86] name[86,91] ([91,92] name[92,93] ([93,94] )[94,95] ,[95,96] name[96,97] )[97,98] ;[98,99] name[99,104] ([104,105] name[105,106] ([106,107] )[107,108] ,[108,109] name[109,110] +/-[110,111] name[111,112] )[112,113] }[113,114] function[114,122] *[122,123] name[123,124] ([124,125] )[125,126] {[126,127] name[127,132] ([132,133] name[133,134] ([134,135] )[135,136] ,[136,137] name[137,138] )[138,139] ;[139,140] name[140,145] *[145,146] ([146,147] name[147,148] ([148,149] )[149,150] ,[150,151] name[151,152] )[152,153] }[153,154] end=154
```

## parses: tree

```
Program[0,154] sourceType="module"
  body[0]: ExpressionStatement[0,9]
    expression: UnaryExpression[0,8] prefix operator="-"
      argument: SequenceExpression[2,7]
        expressions[0]: CallExpression[2,5]
          callee: Identifier[2,3] name="a"
        expressions[1]: Identifier[6,7] name="b"
  body[1]: ExpressionStatement[9,20]
    expression: UnaryExpression[9,19] prefix operator="~"
      argument: SequenceExpression[11,18]
        expressions[0]: CallExpression[11,14]
          callee: Identifier[11,12] name="a"
        expressions[1]: Identifier[15,16] name="b"
        expressions[2]: Identifier[17,18] name="c"
  body[2]: ExpressionStatement[20,29]
    expression: UnaryExpression[20,28] prefix operator="+"
      argument: SequenceExpression[22,27]
        expressions[0]: CallExpression[22,25]
          callee: Identifier[22,23] name="a"
        expressions[1]: Literal[26,27] value=1 raw="1"
  body[3]: ExpressionStatement[29,39]
    expression: UnaryExpression[29,38] prefix operator="-"
      argument: SequenceExpression[31,37]
        expressions[0]: CallExpression[31,34]
          callee: Identifier[31,32] name="a"
        expressions[1]: UnaryExpression[35,37] prefix operator="-"
          argument: Identifier[36,37] name="b"
  body[4]: ExpressionStatement[39,50]
    expression: AssignmentExpression[39,49] operator="="
      left: Identifier[39,40] name="x"
      right: UnaryExpression[41,49] prefix operator="-"
        argument: SequenceExpression[43,48]
          expressions[0]: CallExpression[43,46]
            callee: Identifier[43,44] name="a"
          expressions[1]: Identifier[47,48] name="b"
  body[5]: ExpressionStatement[50,67]
    expression: UnaryExpression[50,66] prefix operator="-"
      argument: SequenceExpression[52,65]
        expressions[0]: ObjectExpression[52,61]
          properties: Property[53,60] computed kind="init"
            key: CallExpression[54,57]
              callee: Identifier[54,55] name="f"
            value: Literal[59,60] value=0 raw="0"
        expressions[1]: CallExpression[62,65]
          callee: Identifier[62,63] name="g"
  body[6]: FunctionDeclaration[67,114] async
    id: Identifier[82,83] name="h"
    body: BlockStatement[85,114]
      body[0]: ExpressionStatement[86,99]
        expression: AwaitExpression[86,98]
          argument: SequenceExpression[92,97]
            expressions[0]: CallExpression[92,95]
              callee: Identifier[92,93] name="c"
            expressions[1]: Identifier[96,97] name="d"
      body[1]: ExpressionStatement[99,113]
        expression: AwaitExpression[99,113]
          argument: SequenceExpression[105,112]
            expressions[0]: CallExpression[105,108]
              callee: Identifier[105,106] name="c"
            expressions[1]: BinaryExpression[109,112] operator="+"
              left: Identifier[109,110] name="d"
              right: Identifier[111,112] name="e"
  body[7]: FunctionDeclaration[114,154] generator
    id: Identifier[123,124] name="k"
    body: BlockStatement[126,154]
      body[0]: ExpressionStatement[127,140]
        expression: YieldExpression[127,139]
          argument: SequenceExpression[133,138]
            expressions[0]: CallExpression[133,136]
              callee: Identifier[133,134] name="c"
            expressions[1]: Identifier[137,138] name="d"
      body[1]: ExpressionStatement[140,153]
        expression: YieldExpression[140,153] delegate
          argument: SequenceExpression[147,152]
            expressions[0]: CallExpression[147,150]
              callee: Identifier[147,148] name="c"
            expressions[1]: Identifier[151,152] name="d"
```

## prints {"mode":"beautify"}: code

```
-(a(), b);
~(a(), b, c);
+(a(), 1);
-(a(), -b);
x = -(a(), b);
-({ [f()]: 0 }, g());
async function h() {
  await (c(), d);
  await (c(), d + e);
}
function* k() {
  yield (c(), d);
  yield* (c(), d);
}
```

## prints {"mode":"minify"}: code

```
-(a(),b);~(a(),b,c);+(a(),1);-(a(),-b);x=-(a(),b);-({[f()]:0},g());async function h(){await(c(),d);await(c(),d+e)}function*k(){yield(c(),d);yield*(c(),d)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
a(),-b,a(),b,~c,a(),a(),- -b,x=-(a(),b),-({[f()]:0},g());async function h(){c(),await d,c(),await(d+e)}function*k(){c(),yield d,c(),yield*d}
```

## prints {"mode":"copy"}: code

```
-(a(),b);~(a(),b,c);+(a(),1);-(a(),-b);x=-(a(),b);-({[f()]:0},g());async function h(){await(c(),d);await(c(),d+e)}function*k(){yield(c(),d);yield*(c(),d)}
```
