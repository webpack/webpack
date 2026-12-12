## tokenizes: tokens

```
name[0,1] ||[2,4] name[5,6] ^[7,8] name[9,10] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: LogicalExpression[0,10] operator="||"
      left: Identifier[0,1] name="x"
      right: BinaryExpression[5,10] operator="^"
        left: Identifier[5,6] name="y"
        right: Identifier[9,10] name="z"
```

## prints {"mode":"beautify"}: code

```
x || y ^ z;
```

## prints {"mode":"minify"}: code

```
x||y^z;
```

## prints {"mode":"copy"}: code

```
x || y ^ z

```
