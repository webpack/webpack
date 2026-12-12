## tokenizes: tokens

```
[[0,1] ...[1,4] ([4,5] name[5,6] )[6,7] ][7,8] =[9,10] [[11,12] ][12,13] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: AssignmentExpression[0,13] operator="="
      left: ArrayPattern[0,8]
        elements: RestElement[1,7]
          argument: Identifier[5,6] name="a"
      right: ArrayExpression[11,13]
```

## prints {"mode":"beautify"}: code

```
[...a] = [];
```

## prints {"mode":"minify"}: code

```
[...a]=[];
```

## prints {"mode":"copy"}: code

```
[...(a)] = []

```
