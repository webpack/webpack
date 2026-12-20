## tokenizes: tokens

```
if[0,2] ([3,4] true[4,8] )[8,9] {[10,11] name[14,19] num[20,21] ;[21,22] }[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: IfStatement[0,24]
    test: Literal[4,8] value=true raw="true"
    consequent: BlockStatement[10,24]
      body: ExpressionStatement[14,22]
        expression: AwaitExpression[14,21]
          argument: Literal[20,21] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
if (true) {
  await 0;
}
```

## prints {"mode":"minify"}: code

```
if(true){await 0}
```
