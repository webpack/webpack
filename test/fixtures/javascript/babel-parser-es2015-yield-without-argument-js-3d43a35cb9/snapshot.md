## tokenizes: tokens

```
function[0,8] *[8,9] name[10,11] ([11,12] )[12,13] {[14,15] ([18,19] name[19,24] )[24,25] ;[25,26] [[29,30] name[30,35] ][35,36] ;[36,37] {[40,41] name[42,47] }[48,49] ;[49,50] name[53,58] ;[58,59] true[62,66] ?[67,68] name[69,74] :[75,76] num[77,78] ;[78,79] name[82,87] ,[87,88] num[89,90] ;[90,91] }[92,93] end=94
```

## parses: tree

```
Program[0,94] sourceType="module"
  body: FunctionDeclaration[0,93] generator
    id: Identifier[10,11] name="f"
    body: BlockStatement[14,93]
      body[0]: ExpressionStatement[18,26]
        expression: YieldExpression[19,24]
      body[1]: ExpressionStatement[29,37]
        expression: ArrayExpression[29,36]
          elements: YieldExpression[30,35]
      body[2]: BlockStatement[40,49]
        body: ExpressionStatement[42,47]
          expression: YieldExpression[42,47]
      body[3]: EmptyStatement[49,50]
      body[4]: ExpressionStatement[53,59]
        expression: YieldExpression[53,58]
      body[5]: ExpressionStatement[62,79]
        expression: ConditionalExpression[62,78]
          test: Literal[62,66] value=true raw="true"
          consequent: YieldExpression[69,74]
          alternate: Literal[77,78] value=1 raw="1"
      body[6]: ExpressionStatement[82,91]
        expression: SequenceExpression[82,90]
          expressions[0]: YieldExpression[82,87]
          expressions[1]: Literal[89,90] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function* f() {
  yield;
  [yield];
  {
    yield;
  }
  yield;
  true ? yield : 1;
  yield, 1;
}
```

## prints {"mode":"minify"}: code

```
function*f(){yield;[yield];{yield}yield;true?yield:1;yield,1}
```

## prints {"mode":"copy"}: code

```
function* f() {
  (yield);
  [yield];
  { yield };
  yield;
  true ? yield : 1;
  yield, 1;
}

```
