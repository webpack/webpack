## tokenizes: tokens

```
name[0,1] </>/<=/>=[1,2] !/~[2,3] ++/--[3,5] name[5,6] ;[6,7] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: BinaryExpression[0,6] operator="<"
      left: Identifier[0,1] name="a"
      right: UnaryExpression[2,6] prefix operator="!"
        argument: UpdateExpression[3,6] prefix operator="--"
          argument: Identifier[5,6] name="b"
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
a<!--b;

```
