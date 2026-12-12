## tokenizes: tokens

```
([0,1] {[1,2] *[3,4] name[4,7] ([7,8] )[8,9] {[10,11] name[12,17] num[18,19] ;[19,20] }[21,22] }[23,24] )[24,25] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ExpressionStatement[0,25]
    expression: ObjectExpression[1,24]
      properties: Property[3,22] method kind="init"
        key: Identifier[4,7] name="foo"
        value: FunctionExpression[7,22] generator
          body: BlockStatement[10,22]
            body: ExpressionStatement[12,20]
              expression: YieldExpression[12,19]
                argument: Literal[18,19] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
(
  {
    * foo() {
      yield 3;
    }
  }
);
```

## prints {"mode":"minify"}: code

```
({*foo(){yield 3}});
```

## prints {"mode":"copy"}: code

```
({ *foo() { yield 3; } })

```
