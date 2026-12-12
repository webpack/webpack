## tokenizes: tokens

```
name[0,3] ([3,4] name[4,5] ,[5,6] string[7,10|8,9]="=" ,[10,11] num[12,13] ,[13,14] )[14,15] ;[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: CallExpression[0,15]
      callee: Identifier[0,3] name="log"
      arguments[0]: Identifier[4,5] name="n"
      arguments[1]: Literal[7,10] value="=" raw="'='"
      arguments[2]: Literal[12,13] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
log(n, "=", 2);
```

## prints {"mode":"minify"}: code

```
log(n,"=",2);
```

## prints {"mode":"copy"}: code

```
log(n, '=', 2,);
```
