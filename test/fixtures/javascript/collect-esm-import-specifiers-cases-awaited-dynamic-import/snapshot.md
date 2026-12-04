## tokenizes: tokens

```
name[0,5] import[6,12] ([12,13] string[13,18|14,17]="./a" )[18,19] ;[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExpressionStatement[0,20]
    expression: AwaitExpression[0,19]
      argument: ImportExpression[6,19]
        source: Literal[13,18] value="./a" raw="\"./a\""
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
await import("./a");
```
