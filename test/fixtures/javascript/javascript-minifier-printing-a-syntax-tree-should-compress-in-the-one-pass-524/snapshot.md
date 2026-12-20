## tokenizes: tokens

```
name[0,1] ==/!=/===/!==[1,3] null[3,7] &&[7,9] name[9,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: LogicalExpression[0,10] operator="&&"
      left: BinaryExpression[0,7] operator="=="
        left: Identifier[0,1] name="x"
        right: Literal[3,7] raw="null"
      right: Identifier[9,10] name="y"
```

## prints {"mode":"beautify"}: code

```
x == null && y;
```

## prints {"mode":"minify"}: code

```
x==null&&y;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"ecma":2019}: code

```
x==null&&y;
```

## prints {"mode":"copy"}: code

```
x==null&&y
```
