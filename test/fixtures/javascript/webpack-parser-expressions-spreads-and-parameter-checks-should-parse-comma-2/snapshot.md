## tokenizes: tokens

```
name[0,1] ([1,2] ...[2,5] name[5,9] )[9,10] ;[10,11] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: CallExpression[0,10]
      callee: Identifier[0,1] name="f"
      arguments: SpreadElement[2,9]
        argument: Identifier[5,9] name="args"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
f(...args);
```
