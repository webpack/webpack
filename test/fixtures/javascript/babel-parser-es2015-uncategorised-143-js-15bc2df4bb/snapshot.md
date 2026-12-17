## tokenizes: tokens

```
([0,1] {[1,2] [[2,3] name[3,4] ][4,5] :[5,6] function[7,15] ([15,16] )[16,17] {[18,19] }[19,20] }[20,21] )[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExpressionStatement[0,22]
    expression: ObjectExpression[1,21]
      properties: Property[2,20] computed kind="init"
        key: Identifier[3,4] name="x"
        value: FunctionExpression[7,20]
          body: BlockStatement[18,20]
```

## prints {"mode":"beautify"}: code

```
({ [x]: function () {} });
```

## prints {"mode":"minify"}: code

```
({[x]:function(){}});
```

## prints {"mode":"copy"}: code

```
({[x]: function() {}})
```
