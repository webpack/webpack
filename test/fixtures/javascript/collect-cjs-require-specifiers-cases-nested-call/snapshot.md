## tokenizes: tokens

```
name[0,1] ([1,2] name[2,9] ([9,10] string[10,15|11,14]="./a" )[15,16] ,[16,17] name[18,25] ([25,26] string[26,31|27,30]="./b" )[31,32] )[32,33] ;[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: ExpressionStatement[0,34]
    expression: CallExpression[0,33]
      callee: Identifier[0,1] name="f"
      arguments[0]: CallExpression[2,16]
        callee: Identifier[2,9] name="require"
        arguments: Literal[10,15] value="./a" raw="\"./a\""
      arguments[1]: CallExpression[18,32]
        callee: Identifier[18,25] name="require"
        arguments: Literal[26,31] value="./b" raw="\"./b\""
```

## prints {"mode":"beautify"}: code

```
f(require("./a"), require("./b"));
```

## prints {"mode":"minify"}: code

```
f(require("./a"),require("./b"));
```
