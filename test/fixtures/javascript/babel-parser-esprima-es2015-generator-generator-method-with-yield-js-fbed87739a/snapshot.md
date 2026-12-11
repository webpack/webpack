## tokenizes: tokens

```
([0,1] {[1,2] *[3,4] name[4,7] ([7,8] )[8,9] {[10,11] name[12,17] ;[17,18] }[19,20] }[21,22] )[22,23] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ExpressionStatement[0,23]
    expression: ObjectExpression[1,22]
      properties: Property[3,20] method kind="init"
        key: Identifier[4,7] name="foo"
        value: FunctionExpression[7,20] generator
          body: BlockStatement[10,20]
            body: ExpressionStatement[12,18]
              expression: YieldExpression[12,17]
```

## prints {"mode":"beautify"}: code

```
(
  {
    * foo() {
      yield;
    }
  }
);
```

## prints {"mode":"minify"}: code

```
({*foo(){yield}});
```

## prints {"mode":"copy"}: code

```
({ *foo() { yield; } })

```
