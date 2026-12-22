## tokenizes: tokens

```
([0,1] void[1,5] name[6,9] )[9,10] ??[11,13] ([14,15] name[15,19] ==/!=/===/!==[20,23] name[24,28] )[28,29] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: ExpressionStatement[0,29]
    expression: LogicalExpression[0,29] operator="??"
      left: UnaryExpression[1,9] prefix operator="void"
        argument: Identifier[6,9] name="foo"
      right: BinaryExpression[15,28] operator="!=="
        left: Identifier[15,19] name="bar1"
        right: Identifier[24,28] name="bar2"
```

## prints {"mode":"beautify"}: code

```
void foo ?? bar1 !== bar2;
```

## prints {"mode":"minify"}: code

```
void foo??bar1!==bar2;
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"mode":"minify"}: code

```
foo,bar1,bar2;
```

## prints {"mode":"copy"}: code

```
(void foo) ?? (bar1 !== bar2)

```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
foo,bar1,bar2;
```
