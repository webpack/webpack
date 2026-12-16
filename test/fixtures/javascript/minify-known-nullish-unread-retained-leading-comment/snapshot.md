## tokenizes: tokens

```
comment[0,18|2,16|0,2]/* ([19,20] void[20,24] name[25,28] )[28,29] ??[30,32] ([33,34] name[34,38] ==/!=/===/!==[39,42] name[43,47] )[47,48] ;[48,49] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body: ExpressionStatement[19,49]
    expression: LogicalExpression[19,48] operator="??"
      left: UnaryExpression[20,28] prefix operator="void"
        argument: Identifier[25,28] name="foo"
      right: BinaryExpression[34,47] operator="!=="
        left: Identifier[34,38] name="bar1"
        right: Identifier[43,47] name="bar2"
```

## prints {"mode":"beautify"}: code

```
void foo ?? bar1 !== bar2;
```

## prints {"mode":"minify"}: code

```
void foo??bar1!==bar2;
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":false,"module":false,"ecma":2020,"format":{"comments":true},"mode":"minify"}: code

```
/* keep-leading */void foo??bar1!==bar2;
```

## prints {"mode":"copy"}: code

```
/* keep-leading */ (void foo) ?? (bar1 !== bar2);

```
