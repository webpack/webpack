## tokenizes: tokens

```
name[0,2] =[3,4] ([5,6] )[6,7] =>[8,10] ([11,12] name[12,13] =[14,15] name[16,17] comment[18,27|20,25|18,20]/* )[27,28] ;[28,29] name[30,32] =[33,34] ([35,36] )[36,37] =>[38,40] name[41,42] =[43,44] name[45,46] comment[47,56|49,54|47,49]/* ;[56,57] name[58,60] =[61,62] ([63,64] )[64,65] =>[66,68] name[69,70] =[71,72] name[73,74] ;[74,75] comment[76,85|78,83|76,78]/* name[87,100] =[101,102] ([103,104] name[104,117] )[117,118] =>[119,121] ([122,123] name[126,152] =[153,154] name[155,186] comment[187,196|189,194|187,189]/* )[197,198] ;[198,199] name[201,214] =[215,216] ([217,218] name[218,231] )[231,232] =>[233,235] name[238,264] =[265,266] name[267,298] comment[299,308|301,306|299,301]/* ;[309,310] end=311
```

## parses: tree

```
Program[0,311] sourceType="module"
  body[0]: ExpressionStatement[0,29]
    expression: AssignmentExpression[0,28] operator="="
      left: Identifier[0,2] name="fn"
      right: ArrowFunctionExpression[5,28] expression
        body: AssignmentExpression[12,17] operator="="
          left: Identifier[12,13] name="a"
          right: Identifier[16,17] name="b"
  body[1]: ExpressionStatement[30,57]
    expression: AssignmentExpression[30,46] operator="="
      left: Identifier[30,32] name="fn"
      right: ArrowFunctionExpression[35,46] expression
        body: AssignmentExpression[41,46] operator="="
          left: Identifier[41,42] name="a"
          right: Identifier[45,46] name="b"
  body[2]: ExpressionStatement[58,75]
    expression: AssignmentExpression[58,74] operator="="
      left: Identifier[58,60] name="fn"
      right: ArrowFunctionExpression[63,74] expression
        body: AssignmentExpression[69,74] operator="="
          left: Identifier[69,70] name="a"
          right: Identifier[73,74] name="b"
  body[3]: ExpressionStatement[87,199]
    expression: AssignmentExpression[87,198] operator="="
      left: Identifier[87,100] name="multilineCase"
      right: ArrowFunctionExpression[103,198] expression
        params: Identifier[104,117] name="someParameter"
        body: AssignmentExpression[126,186] operator="="
          left: Identifier[126,152] name="someVeryLongIdentifierName"
          right: Identifier[155,186] name="someVeryLongValueExpressionName"
  body[4]: ExpressionStatement[201,310]
    expression: AssignmentExpression[201,298] operator="="
      left: Identifier[201,214] name="multilineCase"
      right: ArrowFunctionExpression[217,298] expression
        params: Identifier[218,231] name="someParameter"
        body: AssignmentExpression[238,298] operator="="
          left: Identifier[238,264] name="someVeryLongIdentifierName"
          right: Identifier[267,298] name="someVeryLongValueExpressionName"
```

## prints {"mode":"beautify"}: code

```
fn = () => a = b;
fn = () => a = b;
fn = () => a = b;
multilineCase = (someParameter) => someVeryLongIdentifierName =
  someVeryLongValueExpressionName;

multilineCase = (someParameter) => someVeryLongIdentifierName =
  someVeryLongValueExpressionName;
```

## prints {"mode":"minify"}: code

```
fn=()=>a=b;fn=()=>a=b;fn=()=>a=b;multilineCase=someParameter=>someVeryLongIdentifierName=someVeryLongValueExpressionName;multilineCase=someParameter=>someVeryLongIdentifierName=someVeryLongValueExpressionName;
```

## prints {"mode":"copy"}: code

```
fn = () => (a = b /* abc */);
fn = () => a = b /* abc */;
fn = () => a = b; /* abc */

multilineCase = (someParameter) => (
  someVeryLongIdentifierName = someVeryLongValueExpressionName /* abc */
);

multilineCase = (someParameter) =>
  someVeryLongIdentifierName = someVeryLongValueExpressionName /* abc */
;

```
