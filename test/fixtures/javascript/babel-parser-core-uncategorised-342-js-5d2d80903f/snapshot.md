## tokenizes: tokens

```
name[0,3] </>/<=/>=[4,5] !/~[5,6] ++/--[6,8] name[8,11] +/-[12,13] name[13,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: BinaryExpression[0,16] operator="<"
      left: Identifier[0,3] name="foo"
      right: BinaryExpression[5,16] operator="+"
        left: UnaryExpression[5,11] prefix operator="!"
          argument: UpdateExpression[6,11] prefix operator="--"
            argument: Identifier[8,11] name="bar"
        right: Identifier[13,16] name="baz"
```

## prints {"mode":"beautify"}: code

```
foo < !--bar + baz;
```

## prints {"mode":"minify"}: code

```
foo< !--bar+baz;
```

## parses {"options":{"sourceType":"script"}}: tree

```
Program[0,16] sourceType="script"
  body: ExpressionStatement[0,16]
    expression: BinaryExpression[0,16] operator="+"
      left: Identifier[0,3] name="foo"
      right: Identifier[13,16] name="baz"
```

## prints {"mode":"copy"}: code

```
foo <!--bar
+baz
```
