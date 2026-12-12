## tokenizes: tokens

```
{[0,1] name[6,7] ([7,8] )[8,9] ;[9,10] comment[15,24|17,24|15,17]// }[25,26] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: BlockStatement[0,26]
    body: ExpressionStatement[6,10]
      expression: CallExpression[6,9]
        callee: Identifier[6,7] name="a"
```

## prints {"mode":"beautify"}: code

```
{
  a();
}
```

## prints {"mode":"minify"}: code

```
{a()}
```

## prints {"mode":"copy"}: code

```
{
    a();
    //comment
}

```
