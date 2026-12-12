## tokenizes: tokens

```
name[0,1] ??[5,7] name[8,9] ??[12,14] name[15,16] ;[16,17] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: LogicalExpression[0,16] operator="??"
      left: LogicalExpression[0,9] operator="??"
        left: Identifier[0,1] name="a"
        right: Identifier[8,9] name="b"
      right: Identifier[15,16] name="c"
```

## prints {"mode":"beautify"}: code

```
a ?? b ?? c;
```

## prints {"mode":"minify"}: code

```
a??b??c;
```

## prints {"mode":"copy"}: code

```
a 
  ?? b
  ?? c;

```
