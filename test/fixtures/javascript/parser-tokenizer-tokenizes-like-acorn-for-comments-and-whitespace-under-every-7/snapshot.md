## tokenizes: tokens

```
name[0,1] </>/<=/>=[2,3] !/~[3,4] ++/--[4,6] name[7,8] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: BinaryExpression[0,8] operator="<"
      left: Identifier[0,1] name="a"
      right: UnaryExpression[3,8] prefix operator="!"
        argument: UpdateExpression[4,8] prefix operator="--"
          argument: Identifier[7,8] name="b"
```

## prints {"mode":"beautify"}: code

```
a < !--b;
```

## prints {"mode":"minify"}: code

```
a< !--b;
```

## parses {"options":{"sourceType":"script"}}: tree

```
Program[0,8] sourceType="script"
  body: ExpressionStatement[0,1]
    expression: Identifier[0,1] name="a"
```

## prints {"mode":"copy"}: code

```
a <!-- b
```
