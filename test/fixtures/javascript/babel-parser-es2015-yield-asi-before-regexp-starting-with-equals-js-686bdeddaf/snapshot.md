## tokenizes: tokens

```
function[0,8] *[8,9] name[10,11] ([11,12] )[12,13] {[14,15] name[18,19] ?[20,21] name[22,23] :[24,25] name[26,31] ([32,33] )[33,34] =>[35,37] {[38,39] }[39,40] regexp[43,46|44,45]=/=/ ;[46,47] name[50,51] ?[52,53] name[54,55] :[56,57] name[58,63] regexp[66,69|67,68]=/=/ ;[69,70] }[71,72] end=73
```

## parses: tree

```
Program[0,73] sourceType="module"
  body: FunctionDeclaration[0,72] generator
    id: Identifier[10,11] name="g"
    body: BlockStatement[14,72]
      body[0]: ExpressionStatement[18,40]
        expression: ConditionalExpression[18,40]
          test: Identifier[18,19] name="a"
          consequent: Identifier[22,23] name="b"
          alternate: YieldExpression[26,40]
            argument: ArrowFunctionExpression[32,40]
              body: BlockStatement[38,40]
      body[1]: ExpressionStatement[43,47]
        expression: Literal[43,46] raw="/=/"
      body[2]: ExpressionStatement[50,63]
        expression: ConditionalExpression[50,63]
          test: Identifier[50,51] name="a"
          consequent: Identifier[54,55] name="b"
          alternate: YieldExpression[58,63]
      body[3]: ExpressionStatement[66,70]
        expression: Literal[66,69] raw="/=/"
```

## prints {"mode":"beautify"}: code

```
function* g() {
  a ? b : yield () => {};
  /=/;
  a ? b : yield;
  /=/;
}
```

## prints {"mode":"minify"}: code

```
function*g(){a?b:yield()=>{};/=/;a?b:yield;/=/}
```

## prints {"mode":"copy"}: code

```
function* g() {
  a ? b : yield () => {}
  /=/;
  a ? b : yield
  /=/;
}

```
