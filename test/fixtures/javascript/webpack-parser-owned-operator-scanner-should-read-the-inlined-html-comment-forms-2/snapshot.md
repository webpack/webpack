## tokenizes: tokens

```
name[0,1] </>/<=/>=[2,3] !/~[3,4] ++/--[4,6] name[6,7] ;[7,8] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: BinaryExpression[0,7] operator="<"
      left: Identifier[0,1] name="x"
      right: UnaryExpression[3,7] prefix operator="!"
        argument: UpdateExpression[4,7] prefix operator="--"
          argument: Identifier[6,7] name="y"
```

## prints {"mode":"beautify"}: code

```
x < !--y;
```

## prints {"mode":"minify"}: code

```
x< !--y;
```

## parses {"options":{"sourceType":"script"}}: tree

```
Program[0,8] sourceType="script"
  body: ExpressionStatement[0,1]
    expression: Identifier[0,1] name="x"
```

## prints {"mode":"copy"}: code

```
x <!--y;
```
