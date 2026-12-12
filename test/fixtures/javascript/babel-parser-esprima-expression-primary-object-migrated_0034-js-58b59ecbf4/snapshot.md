## tokenizes: tokens

```
([0,1] {[1,2] [[2,3] name[3,4] ][4,5] ([5,6] )[6,7] {[7,8] }[8,9] }[9,10] )[10,11] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: ObjectExpression[1,10]
      properties: Property[2,9] computed method kind="init"
        key: Identifier[3,4] name="a"
        value: FunctionExpression[5,9]
          body: BlockStatement[7,9]
```

## prints {"mode":"beautify"}: code

```
({ [a]() {} });
```

## prints {"mode":"minify"}: code

```
({[a](){}});
```

## prints {"mode":"copy"}: code

```
({[a](){}})
```
