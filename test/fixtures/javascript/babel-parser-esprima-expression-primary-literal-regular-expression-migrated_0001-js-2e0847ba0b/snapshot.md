## tokenizes: tokens

```
[[0,1] regexp[1,4|2,3]=/q/ ][4,5] end=5
```

## parses: tree

```
Program[0,5] sourceType="module"
  body: ExpressionStatement[0,5]
    expression: ArrayExpression[0,5]
      elements: Literal[1,4] raw="/q/"
```

## prints {"mode":"beautify"}: code

```
[ /q/ ];
```

## prints {"mode":"minify"}: code

```
[/q/];
```
