## tokenizes: tokens

```
name[0,1] =[2,3] ([4,5] )[5,6] =>[7,9] ([10,11] num[11,12] ,[12,13] num[14,15] ,[15,16] num[17,18] comment[19,28|21,26|19,21]/* )[28,29] ;[29,30] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ExpressionStatement[0,30]
    expression: AssignmentExpression[0,29] operator="="
      left: Identifier[0,1] name="a"
      right: ArrowFunctionExpression[4,29] expression
        body: SequenceExpression[11,18]
          expressions[0]: Literal[11,12] value=1 raw="1"
          expressions[1]: Literal[14,15] value=2 raw="2"
          expressions[2]: Literal[17,18] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
a = () => (1, 2, 3);
```

## prints {"mode":"minify"}: code

```
a=()=>(1,2,3);
```

## prints {"mode":"copy"}: code

```
a = () => (1, 2, 3 /* abc */);

```
