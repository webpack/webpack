## tokenizes: tokens

```
name[0,3] </>/<=/>=[4,5] !/~[5,6] ++/--[6,8] name[8,11] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: BinaryExpression[0,11] operator="<"
      left: Identifier[0,3] name="foo"
      right: UnaryExpression[5,11] prefix operator="!"
        argument: UpdateExpression[6,11] prefix operator="--"
          argument: Identifier[8,11] name="bar"
```

## prints {"mode":"minify"}: code

```
foo< !--bar;
```

## parses {"entry":"parseProgram","options":{"sourceType":"script"}}: tree

```
Program[0,12] sourceType="script"
  body: ExpressionStatement[0,3]
    expression: Identifier[0,3] name="foo"
```
