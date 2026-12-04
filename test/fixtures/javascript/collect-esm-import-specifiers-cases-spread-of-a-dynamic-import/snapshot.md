## tokenizes: tokens

```
name[0,1] ([1,2] ...[2,5] import[5,11] ([11,12] string[12,17|13,16]="./a" )[17,18] )[18,19] ;[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExpressionStatement[0,20]
    expression: CallExpression[0,19]
      callee: Identifier[0,1] name="f"
      arguments: SpreadElement[2,18]
        argument: ImportExpression[5,18]
          source: Literal[12,17] value="./a" raw="\"./a\""
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
f(...import("./a"));
```
