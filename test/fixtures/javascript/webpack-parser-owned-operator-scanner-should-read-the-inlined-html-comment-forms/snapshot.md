## tokenizes: tokens

```
name[0,1] </>/<=/>=[2,3] !/~[3,4] ++/--[4,6] name[6,7] name[8,9] ;[9,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body[0]: ExpressionStatement[0,7]
    expression: BinaryExpression[0,7] operator="<"
      left: Identifier[0,1] name="x"
      right: UnaryExpression[3,7] prefix operator="!"
        argument: UpdateExpression[4,7] prefix operator="--"
          argument: Identifier[6,7] name="y"
  body[1]: ExpressionStatement[8,10]
    expression: Identifier[8,9] name="z"
```

## prints {"mode":"beautify"}: code

```
x < !--y;
z;
```

## prints {"mode":"minify"}: code

```
x< !--y;z;
```

## parses {"options":{"sourceType":"script"}}: tree

```
Program[0,10] sourceType="script"
  body[0]: ExpressionStatement[0,1]
    expression: Identifier[0,1] name="x"
  body[1]: ExpressionStatement[8,10]
    expression: Identifier[8,9] name="z"
```

## prints {"mode":"copy"}: code

```
x <!--y
z;
```
