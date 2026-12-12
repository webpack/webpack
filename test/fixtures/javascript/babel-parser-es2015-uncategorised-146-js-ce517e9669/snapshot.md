## tokenizes: tokens

```
([0,1] {[1,2] [[2,3] name[3,4] ][4,5] ([5,6] )[6,7] {[8,9] }[9,10] }[10,11] )[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: ObjectExpression[1,11]
      properties: Property[2,10] computed method kind="init"
        key: Identifier[3,4] name="x"
        value: FunctionExpression[5,10]
          body: BlockStatement[8,10]
```

## prints {"mode":"beautify"}: code

```
({ [x]() {} });
```

## prints {"mode":"minify"}: code

```
({[x](){}});
```

## prints {"mode":"copy"}: code

```
({[x]() {}})
```
