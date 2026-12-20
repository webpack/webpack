## tokenizes: tokens

```
name[0,1] ([2,3] name[4,5] ,[5,6] name[7,8] )[9,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: CallExpression[0,10]
      callee: Identifier[0,1] name="a"
      arguments[0]: Identifier[4,5] name="a"
      arguments[1]: Identifier[7,8] name="b"
```

## prints {"mode":"beautify"}: code

```
a(a, b);
```

## prints {"mode":"minify"}: code

```
a(a,b);
```

## prints {"mode":"minify","source":"in.js"}: code

```
a(a,b);
```

## prints {"mode":"copy"}: code

```
a ( a, b )
```
