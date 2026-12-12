## tokenizes: tokens

```
([0,1] {[1,2] *[3,4] name[4,7] ([7,8] )[8,9] {[10,11] name[12,17] *[17,18] num[19,20] ;[20,21] }[22,23] }[24,25] )[25,26] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ExpressionStatement[0,26]
    expression: ObjectExpression[1,25]
      properties: Property[3,23] method kind="init"
        key: Identifier[4,7] name="foo"
        value: FunctionExpression[7,23] generator
          body: BlockStatement[10,23]
            body: ExpressionStatement[12,21]
              expression: YieldExpression[12,20] delegate
                argument: Literal[19,20] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
(
  {
    * foo() {
      yield* 3;
    }
  }
);
```

## prints {"mode":"minify"}: code

```
({*foo(){yield*3}});
```

## prints {"mode":"copy"}: code

```
({ *foo() { yield* 3; } })

```
