## tokenizes: tokens

```
name[0,1] _=[2,6] name[7,8] ;[8,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: AssignmentExpression[0,8] operator=">>>="
      left: Identifier[0,1] name="a"
      right: Identifier[7,8] name="b"
```

## prints {"mode":"beautify"}: code

```
a >>>= b;
```

## prints {"mode":"minify"}: code

```
a>>>=b;
```
