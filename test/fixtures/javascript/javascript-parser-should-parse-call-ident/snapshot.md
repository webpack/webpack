## tokenizes: tokens

```
name[0,3] ([3,4] string[4,10|5,9]="test" )[10,11] ;[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: CallExpression[0,11]
      callee: Identifier[0,3] name="abc"
      arguments: Literal[4,10] value="test" raw="\"test\""
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
abc("test");
```
