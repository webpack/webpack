## tokenizes: tokens

```
new[0,3] name[4,5] ([5,6] ...[6,9] num[9,11]=0.5 )[11,12] ;[12,13] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: NewExpression[0,12]
      callee: Identifier[4,5] name="f"
      arguments: SpreadElement[6,11]
        argument: Literal[9,11] value=0.5 raw=".5"
```

## prints {"mode":"beautify"}: code

```
new f(....5);
```

## prints {"mode":"copy"}: code

```
new f(....5);

```
