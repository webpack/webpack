## tokenizes: tokens

```
name[0,2] =[3,4] ([5,6] )[6,7] =>[8,10] ([11,12] name[12,13] ,[13,14] name[15,16] ,[16,17] name[18,19] comment[20,29|22,27|20,22]/* )[29,30] ;[30,31] name[32,34] =[35,36] ([37,38] )[38,39] =>[40,42] ([43,44] name[44,45] ,[45,46] name[47,48] ,[48,49] name[50,51] )[51,52] comment[53,62|55,60|53,55]/* ;[62,63] name[65,78] =[79,80] ([81,82] name[82,95] )[95,96] =>[97,99] ([100,101] name[104,130] ,[130,131] name[134,163] ,[163,164] name[167,199] comment[200,209|202,207|200,202]/* )[210,211] ;[211,212] name[214,227] =[228,229] ([230,231] name[231,244] )[244,245] =>[246,248] ([249,250] name[253,279] ,[279,280] name[283,312] ,[312,313] name[316,348] )[349,350] comment[350,359|352,357|350,352]/* ;[359,360] end=361
```

## parses: tree

```
Program[0,361] sourceType="module"
  body[0]: ExpressionStatement[0,31]
    expression: AssignmentExpression[0,30] operator="="
      left: Identifier[0,2] name="fn"
      right: ArrowFunctionExpression[5,30] expression
        body: SequenceExpression[12,19]
          expressions[0]: Identifier[12,13] name="a"
          expressions[1]: Identifier[15,16] name="b"
          expressions[2]: Identifier[18,19] name="c"
  body[1]: ExpressionStatement[32,63]
    expression: AssignmentExpression[32,52] operator="="
      left: Identifier[32,34] name="fn"
      right: ArrowFunctionExpression[37,52] expression
        body: SequenceExpression[44,51]
          expressions[0]: Identifier[44,45] name="a"
          expressions[1]: Identifier[47,48] name="b"
          expressions[2]: Identifier[50,51] name="c"
  body[2]: ExpressionStatement[65,212]
    expression: AssignmentExpression[65,211] operator="="
      left: Identifier[65,78] name="multilineCase"
      right: ArrowFunctionExpression[81,211] expression
        params: Identifier[82,95] name="someParameter"
        body: SequenceExpression[104,199]
          expressions[0]: Identifier[104,130] name="someVeryLongExpressionName"
          expressions[1]: Identifier[134,163] name="anotherVeryLongExpressionName"
          expressions[2]: Identifier[167,199] name="yetAnotherVeryLongExpressionName"
  body[3]: ExpressionStatement[214,360]
    expression: AssignmentExpression[214,350] operator="="
      left: Identifier[214,227] name="multilineCase"
      right: ArrowFunctionExpression[230,350] expression
        params: Identifier[231,244] name="someParameter"
        body: SequenceExpression[253,348]
          expressions[0]: Identifier[253,279] name="someVeryLongExpressionName"
          expressions[1]: Identifier[283,312] name="anotherVeryLongExpressionName"
          expressions[2]: Identifier[316,348] name="yetAnotherVeryLongExpressionName"
```

## prints {"mode":"beautify"}: code

```
fn = () => (a, b, c);
fn = () => (a, b, c);
multilineCase =
  someParameter => (
    someVeryLongExpressionName,
    anotherVeryLongExpressionName,
    yetAnotherVeryLongExpressionName
  );
multilineCase =
  someParameter => (
    someVeryLongExpressionName,
    anotherVeryLongExpressionName,
    yetAnotherVeryLongExpressionName
  );
```

## prints {"mode":"minify"}: code

```
fn=()=>(a,b,c);fn=()=>(a,b,c);multilineCase=someParameter=>(someVeryLongExpressionName,anotherVeryLongExpressionName,yetAnotherVeryLongExpressionName);multilineCase=someParameter=>(someVeryLongExpressionName,anotherVeryLongExpressionName,yetAnotherVeryLongExpressionName);
```

## prints {"mode":"copy"}: code

```
fn = () => (a, b, c /* abc */);
fn = () => (a, b, c) /* abc */;

multilineCase = (someParameter) => (
  someVeryLongExpressionName,
  anotherVeryLongExpressionName,
  yetAnotherVeryLongExpressionName /* abc */
);

multilineCase = (someParameter) => (
  someVeryLongExpressionName,
  anotherVeryLongExpressionName,
  yetAnotherVeryLongExpressionName
)/* abc */;

```
