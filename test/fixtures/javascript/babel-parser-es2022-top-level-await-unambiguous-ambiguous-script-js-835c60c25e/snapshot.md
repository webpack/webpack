## tokenizes: tokens

```
name[0,5] num[6,7] name[9,14] +/-[15,16] num[17,18] name[19,24] +/-[25,26] num[27,28] name[29,34] ([35,36] num[37,38] )[39,40] name[41,46] [[47,48] num[49,50] ][51,52] name[53,58] /[59,60] num[61,62] /[63,64] name[64,65] end=66
```

## parses: tree

```
Program[0,66] sourceType="module"
  body[0]: ExpressionStatement[0,7]
    expression: AwaitExpression[0,7]
      argument: Literal[6,7] value=0 raw="0"
  body[1]: ExpressionStatement[9,18]
    expression: AwaitExpression[9,18]
      argument: UnaryExpression[15,18] prefix operator="+"
        argument: Literal[17,18] value=0 raw="0"
  body[2]: ExpressionStatement[19,28]
    expression: AwaitExpression[19,28]
      argument: UnaryExpression[25,28] prefix operator="-"
        argument: Literal[27,28] value=0 raw="0"
  body[3]: ExpressionStatement[29,40]
    expression: AwaitExpression[29,40]
      argument: Literal[37,38] value=0 raw="0"
  body[4]: ExpressionStatement[41,52]
    expression: AwaitExpression[41,52]
      argument: ArrayExpression[47,52]
        elements: Literal[49,50] value=0 raw="0"
  body[5]: ExpressionStatement[53,65]
    expression: AwaitExpression[53,65]
      argument: Literal[59,65] raw="/ 0 /u"
```

## prints {"mode":"beautify"}: code

```
await 0;

await +0;
await -0;
await 0;
await ([0]);
await / 0 /u;
```

## prints {"mode":"minify"}: code

```
await 0;await+0;await-0;await 0;await([0]);await/ 0 /u;
```

## parses {"options":{"sourceType":"script"}}: tree

```
Program[0,66] sourceType="script"
  body[0]: ExpressionStatement[0,5]
    expression: Identifier[0,5] name="await"
  body[1]: ExpressionStatement[6,7]
    expression: Literal[6,7] value=0 raw="0"
  body[2]: ExpressionStatement[9,18]
    expression: BinaryExpression[9,18] operator="+"
      left: Identifier[9,14] name="await"
      right: Literal[17,18] value=0 raw="0"
  body[3]: ExpressionStatement[19,28]
    expression: BinaryExpression[19,28] operator="-"
      left: Identifier[19,24] name="await"
      right: Literal[27,28] value=0 raw="0"
  body[4]: ExpressionStatement[29,40]
    expression: CallExpression[29,40]
      callee: Identifier[29,34] name="await"
      arguments: Literal[37,38] value=0 raw="0"
  body[5]: ExpressionStatement[41,52]
    expression: MemberExpression[41,52] computed
      object: Identifier[41,46] name="await"
      property: Literal[49,50] value=0 raw="0"
  body[6]: ExpressionStatement[53,65]
    expression: BinaryExpression[53,65] operator="/"
      left: BinaryExpression[53,62] operator="/"
        left: Identifier[53,58] name="await"
        right: Literal[61,62] value=0 raw="0"
      right: Identifier[64,65] name="u"
```

## prints {"mode":"copy"}: code

```
await
0

await + 0
await - 0
await ( 0 )
await [ 0 ]
await / 0 /u

```
