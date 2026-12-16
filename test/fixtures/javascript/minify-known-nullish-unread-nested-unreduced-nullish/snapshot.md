## tokenizes: tokens

```
name[0,4] ??[5,7] ([8,9] ([9,10] void[10,14] name[15,18] )[18,19] ??[20,22] ([23,24] name[24,28] ==/!=/===/!==[29,32] name[33,37] )[37,38] )[38,39] ;[39,40] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: ExpressionStatement[0,40]
    expression: LogicalExpression[0,39] operator="??"
      left: Identifier[0,4] name="flag"
      right: LogicalExpression[9,38] operator="??"
        left: UnaryExpression[10,18] prefix operator="void"
          argument: Identifier[15,18] name="foo"
        right: BinaryExpression[24,37] operator="!=="
          left: Identifier[24,28] name="bar1"
          right: Identifier[33,37] name="bar2"
```

## prints {"mode":"beautify"}: code

```
flag ?? (void foo ?? bar1 !== bar2);
```

## prints {"mode":"minify"}: code

```
flag??(void foo??bar1!==bar2);
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
flag??(foo,bar1!==bar2);
```

## prints {"mode":"copy"}: code

```
flag ?? ((void foo) ?? (bar1 !== bar2));

```
