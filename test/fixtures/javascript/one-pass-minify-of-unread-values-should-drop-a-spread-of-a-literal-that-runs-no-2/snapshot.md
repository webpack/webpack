## tokenizes: tokens

```
[[0,1] ...[1,4] string[4,7|5,6]="s" ][7,8] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: ArrayExpression[0,8]
      elements: SpreadElement[1,7]
        argument: Literal[4,7] value="s" raw="\"s\""
```

## prints {"mode":"beautify"}: code

```
[ ..."s" ];
```

## prints {"mode":"minify"}: code

```
[..."s"];
```
