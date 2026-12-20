## tokenizes: tokens

```
name[0,2] =[3,4] [[5,6] ][6,7] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: AssignmentExpression[0,7] operator="="
      left: Identifier[0,2] name="ⅣⅡ"
      right: ArrayExpression[5,7]
```

## prints {"mode":"beautify"}: code

```
ⅣⅡ = [];
```

## prints {"mode":"minify"}: code

```
ⅣⅡ=[];
```

## prints {"mode":"copy"}: code

```
ⅣⅡ = []
```
