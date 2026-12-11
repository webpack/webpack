## tokenizes: tokens

```
with[0,4] ([5,6] num[6,7] )[7,8] {[9,10] }[10,11] with[13,17] ([18,19] num[19,20] )[20,21] num[22,23] ;[23,24] end=25
```

## parses: tree

```
Program[0,25] sourceType="script"
  body[0]: WithStatement[0,11]
    object: Literal[6,7] value=0 raw="0"
    body: BlockStatement[9,11]
  body[1]: WithStatement[13,24]
    object: Literal[19,20] value=0 raw="0"
    body: ExpressionStatement[22,24]
      expression: Literal[22,23] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (1:0)
```
