## tokenizes: tokens

```
function[0,8] *[8,9] name[10,11] ([11,12] )[12,13] {[14,15] name[16,21] regexp[22,27|23,25|26,27]=/re/g ;[27,28] name[29,34] regexp[35,39|36,38]=/re/ ;[39,40] name[41,46] }[47,48] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body: FunctionDeclaration[0,48] generator
    id: Identifier[10,11] name="g"
    body: BlockStatement[14,48]
      body[0]: ExpressionStatement[16,28]
        expression: YieldExpression[16,27]
          argument: Literal[22,27] raw="/re/g"
      body[1]: ExpressionStatement[29,34]
        expression: YieldExpression[29,34]
      body[2]: ExpressionStatement[35,40]
        expression: Literal[35,39] raw="/re/"
      body[3]: ExpressionStatement[41,46]
        expression: YieldExpression[41,46]
```

## prints {"mode":"beautify"}: code

```
function* g() {
  yield /re/g;
  yield;
  /re/;
  yield;
}
```

## prints {"mode":"minify"}: code

```
function*g(){yield/re/g;yield;/re/;yield}
```

## prints {"mode":"copy"}: code

```
function* g() { yield /re/g; yield
/re/; yield }
```
