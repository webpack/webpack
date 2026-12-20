## tokenizes: tokens

```
([0,1] name[1,6] function[7,15] *[15,16] ([17,18] )[18,19] {[20,21] name[22,27] name[28,33] num[34,35] ;[35,36] }[37,38] )[38,39] ([39,40] )[40,41] ;[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: ExpressionStatement[0,42]
    expression: CallExpression[0,41]
      callee: FunctionExpression[1,38] generator async
        body: BlockStatement[20,38]
          body: ExpressionStatement[22,36]
            expression: YieldExpression[22,35]
              argument: AwaitExpression[28,35]
                argument: Literal[34,35] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
(
  async function* () {
    yield await 1;
  }
)();
```

## prints {"mode":"minify"}: code

```
(async function*(){yield await 1})();
```

## prints {"mode":"copy"}: code

```
(async function* () { yield await 1; })();
```
