## tokenizes: tokens

```
([0,1] name[1,4] ,[4,5] void[5,9] num[10,11] )[11,12] ??[13,15] ([16,17] name[17,21] ==/!=/===/!==[22,25] name[26,30] )[30,31] ;[31,32] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ExpressionStatement[0,32]
    expression: LogicalExpression[0,31] operator="??"
      left: SequenceExpression[1,11]
        expressions[0]: Identifier[1,4] name="foo"
        expressions[1]: UnaryExpression[5,11] prefix operator="void"
          argument: Literal[10,11] value=0 raw="0"
      right: BinaryExpression[17,30] operator="!=="
        left: Identifier[17,21] name="bar1"
        right: Identifier[26,30] name="bar2"
```

## prints {"mode":"beautify"}: code

```
(foo, void 0) ?? bar1 !== bar2;
```

## prints {"mode":"minify"}: code

```
(foo,void 0)??bar1!==bar2;
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
foo,bar1,bar2;
```

## prints {"mode":"copy"}: code

```
(foo,void 0) ?? (bar1 !== bar2);

```
