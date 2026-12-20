## tokenizes: tokens

```
{[0,1] name[2,8] ([8,9] )[9,10] ;[10,11] name[12,18] ([18,19] )[19,20] ;[20,21] }[22,23] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: BlockStatement[0,23]
    body[0]: ExpressionStatement[2,11]
      expression: CallExpression[2,10]
        callee: Identifier[2,8] name="doThis"
    body[1]: ExpressionStatement[12,21]
      expression: CallExpression[12,20]
        callee: Identifier[12,18] name="doThat"
```

## prints {"mode":"beautify"}: code

```
{
  doThis();
  doThat();
}
```

## prints {"mode":"minify"}: code

```
{doThis();doThat()}
```

## prints {"mode":"copy"}: code

```
{ doThis(); doThat(); }

```
