## tokenizes: tokens

```
name[0,4] ??[5,7] ([8,9] name[9,13] ==/!=/===/!==[14,17] name[18,22] )[22,23] ;[23,24] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ExpressionStatement[0,24]
    expression: LogicalExpression[0,23] operator="??"
      left: Identifier[0,4] name="flag"
      right: BinaryExpression[9,22] operator="!=="
        left: Identifier[9,13] name="bar1"
        right: Identifier[18,22] name="bar2"
```

## prints {"mode":"beautify"}: code

```
flag ?? bar1 !== bar2;
```

## prints {"mode":"minify"}: code

```
flag??bar1!==bar2;
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
flag??bar1!==bar2;
```

## prints {"mode":"copy"}: code

```
flag ?? (bar1 !== bar2);

```
