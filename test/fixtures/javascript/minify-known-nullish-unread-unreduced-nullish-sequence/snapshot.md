## tokenizes: tokens

```
name[0,4] ??[5,7] ([8,9] name[9,13] ,[13,14] name[14,18] )[18,19] ;[19,20] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExpressionStatement[0,20]
    expression: LogicalExpression[0,19] operator="??"
      left: Identifier[0,4] name="flag"
      right: SequenceExpression[9,18]
        expressions[0]: Identifier[9,13] name="bar1"
        expressions[1]: Identifier[14,18] name="bar2"
```

## prints {"mode":"beautify"}: code

```
flag ?? (bar1, bar2);
```

## prints {"mode":"minify"}: code

```
flag??(bar1,bar2);
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
flag??(bar1,bar2);
```

## prints {"mode":"copy"}: code

```
flag ?? (bar1,bar2);

```
