## tokenizes: tokens

```
[[0,1] ...[1,4] [[4,5] name[5,6] ([6,7] )[7,8] ][8,9] ,[9,10] ...[10,13] name[13,14] ][14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: ArrayExpression[0,15]
      elements[0]: SpreadElement[1,9]
        argument: ArrayExpression[4,9]
          elements: CallExpression[5,8]
            callee: Identifier[5,6] name="f"
      elements[1]: SpreadElement[10,14]
        argument: Identifier[13,14] name="a"
```

## prints {"mode":"beautify"}: code

```
[...[f()], ...a];
```

## prints {"mode":"minify"}: code

```
[...[f()],...a];
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
[f(),...a];
```

## prints {"mode":"copy"}: code

```
[...[f()],...a]
```
