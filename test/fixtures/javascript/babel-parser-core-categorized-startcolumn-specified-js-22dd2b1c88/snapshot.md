## tokenizes: tokens

```
name[0,4] ([4,5] num[5,6] )[6,7] ;[7,8] name[9,12] ([12,13] num[13,14] )[14,15] ;[15,16] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body[0]: ExpressionStatement[0,8]
    expression: CallExpression[0,7]
      callee: Identifier[0,4] name="call"
      arguments: Literal[5,6] value=1 raw="1"
  body[1]: ExpressionStatement[9,16]
    expression: CallExpression[9,15]
      callee: Identifier[9,12] name="run"
      arguments: Literal[13,14] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
call(1);
run(2);
```

## prints {"mode":"minify"}: code

```
call(1);run(2);
```

## prints {"mode":"copy"}: code

```
call(1);
run(2);

```
