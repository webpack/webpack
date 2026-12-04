## tokenizes: tokens

```
name[0,1] ([1,2] ...[2,5] name[5,12] ([12,13] string[13,18|14,17]="./a" )[18,19] )[19,20] ;[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExpressionStatement[0,21]
    expression: CallExpression[0,20]
      callee: Identifier[0,1] name="f"
      arguments: SpreadElement[2,19]
        argument: CallExpression[5,19]
          callee: Identifier[5,12] name="require"
          arguments: Literal[13,18] value="./a" raw="\"./a\""
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
f(...require("./a"));
```
