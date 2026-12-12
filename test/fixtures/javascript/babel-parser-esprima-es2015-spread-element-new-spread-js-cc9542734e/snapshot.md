## tokenizes: tokens

```
new[0,3] name[4,5] ([5,6] ...[6,9] name[9,10] )[10,11] ;[11,12] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: NewExpression[0,11]
      callee: Identifier[4,5] name="f"
      arguments: SpreadElement[6,10]
        argument: Identifier[9,10] name="g"
```

## prints {"mode":"beautify"}: code

```
new f(...g);
```

## prints {"mode":"copy"}: code

```
new f(...g);

```
