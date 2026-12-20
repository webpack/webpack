## tokenizes: tokens

```
[[0,1] ...[1,4] name[4,5] ][5,6] =[7,8] name[9,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: AssignmentExpression[0,10] operator="="
      left: ArrayPattern[0,6]
        elements: RestElement[1,5]
          argument: Identifier[4,5] name="a"
      right: Identifier[9,10] name="b"
```

## prints {"mode":"beautify"}: code

```
[...a] = b;
```

## prints {"mode":"minify"}: code

```
[...a]=b;
```

## prints {"mode":"copy"}: code

```
[...a] = b
```
