## tokenizes: tokens

```
([0,1] name[1,4] ,[4,5] void[5,9] name[10,13] )[13,14] ??[15,17] ([18,19] name[19,23] ==/!=/===/!==[24,27] name[28,32] )[32,33] ;[33,34] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: ExpressionStatement[0,34]
    expression: LogicalExpression[0,33] operator="??"
      left: SequenceExpression[1,13]
        expressions[0]: Identifier[1,4] name="foo"
        expressions[1]: UnaryExpression[5,13] prefix operator="void"
          argument: Identifier[10,13] name="obj"
      right: BinaryExpression[19,32] operator="!=="
        left: Identifier[19,23] name="bar1"
        right: Identifier[28,32] name="bar2"
```

## prints {"mode":"beautify"}: code

```
(foo, void obj) ?? bar1 !== bar2;
```

## prints {"mode":"minify"}: code

```
(foo,void obj)??bar1!==bar2;
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
foo,obj,bar1,bar2;
```

## prints {"mode":"copy"}: code

```
(foo,void obj) ?? (bar1 !== bar2);

```
