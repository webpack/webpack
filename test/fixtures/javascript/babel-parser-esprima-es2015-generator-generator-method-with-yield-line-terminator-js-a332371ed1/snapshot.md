## tokenizes: tokens

```
([0,1] {[1,2] *[3,4] name[4,7] ([7,8] )[8,9] {[10,11] name[15,20] num[23,24] }[25,26] }[27,28] )[28,29] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: ExpressionStatement[0,29]
    expression: ObjectExpression[1,28]
      properties: Property[3,26] method kind="init"
        key: Identifier[4,7] name="foo"
        value: FunctionExpression[7,26] generator
          body: BlockStatement[10,26]
            body[0]: ExpressionStatement[15,20]
              expression: YieldExpression[15,20]
            body[1]: ExpressionStatement[23,24]
              expression: Literal[23,24] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
(
  {
    * foo() {
      yield;
      3;
    }
  }
);
```

## prints {"mode":"minify"}: code

```
({*foo(){yield;3}});
```

## prints {"mode":"copy"}: code

```
({ *foo() { 
  yield
  3
} })

```
