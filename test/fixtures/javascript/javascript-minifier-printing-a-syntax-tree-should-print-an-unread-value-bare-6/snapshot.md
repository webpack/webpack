## tokenizes: tokens

```
name[0,1] :[1,2] num[2,3] ;[3,4] name[4,5] ([5,6] )[6,7] ;[7,8] if[8,10] ([10,11] name[11,12] )[12,13] name[13,14] :[14,15] num[15,16] ;[16,17] +/-[17,18] ([18,19] num[19,20] ,[20,21] num[21,23]=2n )[23,24] ;[24,25] +/-[25,26] ([26,27] num[27,28] ,[28,29] name[29,30] ([30,31] )[31,32] )[32,33] ;[33,34] function[34,42] *[42,43] name[43,44] ([44,45] )[45,46] {[46,47] name[47,52] ([52,53] num[53,54] ,[54,55] name[55,56] ([56,57] )[57,58] )[58,59] }[59,60] delete[60,66] ([66,67] num[67,68] ,[68,69] name[69,70] [[70,71] name[71,72] ][72,73] )[73,74] ;[74,75] name[75,76] ([76,77] )[77,78] ,[78,79] delete[79,85] ([85,86] num[86,87] ,[87,88] name[88,89] [[89,90] name[90,91] ][91,92] )[92,93] ,[93,94] name[94,95] ([95,96] )[96,97] ;[97,98] !/~[98,99] delete[99,105] ([105,106] num[106,107] ,[107,108] name[108,109] [[109,110] name[110,111] ][111,112] )[112,113] end=113
```

## parses: tree

```
Program[0,113] sourceType="module"
  body[0]: LabeledStatement[0,4]
    label: Identifier[0,1] name="a"
    body: ExpressionStatement[2,4]
      expression: Literal[2,3] value=1 raw="1"
  body[1]: ExpressionStatement[4,8]
    expression: CallExpression[4,7]
      callee: Identifier[4,5] name="b"
  body[2]: IfStatement[8,17]
    test: Identifier[11,12] name="c"
    consequent: LabeledStatement[13,17]
      label: Identifier[13,14] name="l"
      body: ExpressionStatement[15,17]
        expression: Literal[15,16] value=2 raw="2"
  body[3]: ExpressionStatement[17,25]
    expression: UnaryExpression[17,24] prefix operator="+"
      argument: SequenceExpression[19,23]
        expressions[0]: Literal[19,20] value=1 raw="1"
        expressions[1]: Literal[21,23] value=2n raw="2n"
  body[4]: ExpressionStatement[25,34]
    expression: UnaryExpression[25,33] prefix operator="-"
      argument: SequenceExpression[27,32]
        expressions[0]: Literal[27,28] value=1 raw="1"
        expressions[1]: CallExpression[29,32]
          callee: Identifier[29,30] name="d"
  body[5]: FunctionDeclaration[34,60] generator
    id: Identifier[43,44] name="e"
    body: BlockStatement[46,60]
      body: ExpressionStatement[47,59]
        expression: YieldExpression[47,59]
          argument: SequenceExpression[53,58]
            expressions[0]: Literal[53,54] value=1 raw="1"
            expressions[1]: CallExpression[55,58]
              callee: Identifier[55,56] name="f"
  body[6]: ExpressionStatement[60,75]
    expression: UnaryExpression[60,74] prefix operator="delete"
      argument: SequenceExpression[67,73]
        expressions[0]: Literal[67,68] value=2 raw="2"
        expressions[1]: MemberExpression[69,73] computed
          object: Identifier[69,70] name="x"
          property: Identifier[71,72] name="y"
  body[7]: ExpressionStatement[75,98]
    expression: SequenceExpression[75,97]
      expressions[0]: CallExpression[75,78]
        callee: Identifier[75,76] name="g"
      expressions[1]: UnaryExpression[79,93] prefix operator="delete"
        argument: SequenceExpression[86,92]
          expressions[0]: Literal[86,87] value=2 raw="2"
          expressions[1]: MemberExpression[88,92] computed
            object: Identifier[88,89] name="x"
            property: Identifier[90,91] name="z"
      expressions[2]: CallExpression[94,97]
        callee: Identifier[94,95] name="h"
  body[8]: ExpressionStatement[98,113]
    expression: UnaryExpression[98,113] prefix operator="!"
      argument: UnaryExpression[99,113] prefix operator="delete"
        argument: SequenceExpression[106,112]
          expressions[0]: Literal[106,107] value=2 raw="2"
          expressions[1]: MemberExpression[108,112] computed
            object: Identifier[108,109] name="x"
            property: Identifier[110,111] name="w"
```

## prints {"mode":"beautify"}: code

```
a: 1;
b();
if (c) l: 2;
+(1, 2n);
-(1, d());
function* e() {
  yield (1, f());
}
delete (2, x[y]);
g(), delete (2, x[z]), h();
!delete (2, x[w]);
```

## prints {"mode":"minify"}: code

```
a:1;b();if(c)l:2;+(1,2n);-(1,d());function*e(){yield(1,f())}delete(2,x[y]);g(),delete(2,x[z]),h();!delete(2,x[w]);
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
b(),c,+2n,-d();function*e(){yield f()}x[y],g(),x[z],h(),x[w];
```

## prints {"mode":"copy"}: code

```
a:1;b();if(c)l:2;+(1,2n);-(1,d());function*e(){yield(1,f())}delete(2,x[y]);g(),delete(2,x[z]),h();!delete(2,x[w])
```
