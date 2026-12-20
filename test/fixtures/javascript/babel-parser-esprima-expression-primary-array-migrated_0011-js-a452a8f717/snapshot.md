## tokenizes: tokens

```
name[0,12]="ⅣⅡ" =[13,14] [[15,16] ][16,17] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: AssignmentExpression[0,17] operator="="
      left: Identifier[0,12] name="ⅣⅡ"
      right: ArrayExpression[15,17]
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
\u2163\u2161 = []

```
