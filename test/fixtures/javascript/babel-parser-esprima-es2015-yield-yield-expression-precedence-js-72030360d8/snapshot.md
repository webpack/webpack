## tokenizes: tokens

```
function[0,8] *[9,10] name[10,11] ([11,12] )[12,13] {[14,15] name[16,21] name[22,23] =[23,24] name[24,25] ,[25,26] name[27,32] *[32,33] name[34,35] =[35,36] name[36,37] ,[37,38] name[39,40] }[41,42] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: FunctionDeclaration[0,42] generator
    id: Identifier[10,11] name="g"
    body: BlockStatement[14,42]
      body: ExpressionStatement[16,40]
        expression: SequenceExpression[16,40]
          expressions[0]: YieldExpression[16,25]
            argument: AssignmentExpression[22,25] operator="="
              left: Identifier[22,23] name="a"
              right: Identifier[24,25] name="b"
          expressions[1]: YieldExpression[27,37] delegate
            argument: AssignmentExpression[34,37] operator="="
              left: Identifier[34,35] name="c"
              right: Identifier[36,37] name="d"
          expressions[2]: Identifier[39,40] name="e"
```

## prints {"mode":"beautify"}: code

```
function* g() {
  yield a = b, yield* c = d, e;
}
```

## prints {"mode":"minify"}: code

```
function*g(){yield a=b,yield*c=d,e}
```

## prints {"mode":"copy"}: code

```
function *g() { yield a=b, yield* c=d, e }

```
