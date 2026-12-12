## tokenizes: tokens

```
name[0,1] .[1,2] in[2,4] /[5,6] name[7,8] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: BinaryExpression[0,8] operator="/"
      left: MemberExpression[0,4]
        object: Identifier[0,1] name="a"
        property: Identifier[2,4] name="in"
      right: Identifier[7,8] name="b"
```

## prints {"mode":"beautify"}: code

```
a.in / b;
```

## prints {"mode":"minify"}: code

```
a.in/b;
```

## prints {"mode":"copy"}: code

```
a.in / b
```
