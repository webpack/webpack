## tokenizes: tokens

```
name[0,1] ([1,2] ...[2,5] num[5,7]=0.5 )[7,8] ;[8,9] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: CallExpression[0,8]
      callee: Identifier[0,1] name="f"
      arguments: SpreadElement[2,7]
        argument: Literal[5,7] value=0.5 raw=".5"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
f(....5);
```
