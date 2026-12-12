## tokenizes: tokens

```
name[0,3] ??[4,6] num[7,8] ;[8,9] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: LogicalExpression[0,8] operator="??"
      left: Identifier[0,3] name="foo"
      right: Literal[7,8] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
foo ?? 1;
```

## prints {"mode":"minify"}: code

```
foo??1;
```

## prints {"mode":"copy"}: code

```
foo ?? 1;

```
