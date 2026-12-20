## tokenizes: tokens

```
[[0,1] name[1,2] ][2,3] =[3,4] name[4,5] ;[5,6] end=6
```

## parses: tree

```
Program[0,6] sourceType="module"
  body: ExpressionStatement[0,6]
    expression: AssignmentExpression[0,5] operator="="
      left: ArrayPattern[0,3]
        elements: Identifier[1,2] name="a"
      right: Identifier[4,5] name="b"
```

## prints {"mode":"beautify"}: code

```
[a] = b;
```

## prints {"mode":"minify"}: code

```
[a]=b;
```

## prints {"mode":"copy"}: code

```
[a]=b;
```
