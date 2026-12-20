## tokenizes: tokens

```
([0,1] name[1,4] ,[4,5] null[5,9] )[9,10] ??[11,13] ([14,15] name[15,19] ==/!=/===/!==[20,23] name[24,28] )[28,29] ;[29,30] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ExpressionStatement[0,30]
    expression: LogicalExpression[0,29] operator="??"
      left: SequenceExpression[1,9]
        expressions[0]: Identifier[1,4] name="foo"
        expressions[1]: Literal[5,9] raw="null"
      right: BinaryExpression[15,28] operator="!=="
        left: Identifier[15,19] name="bar1"
        right: Identifier[24,28] name="bar2"
```

## prints {"mode":"beautify"}: code

```
(foo, null) ?? bar1 !== bar2;
```

## prints {"mode":"minify"}: code

```
(foo,null)??bar1!==bar2;
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
foo,bar1,bar2;
```

## prints {"mode":"copy"}: code

```
(foo,null) ?? (bar1 !== bar2);

```
