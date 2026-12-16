## tokenizes: tokens

```
([0,1] void[1,5] comment[6,21|8,19|6,8]/* name[22,25] )[25,26] ??[27,29] ([30,31] name[31,35] ==/!=/===/!==[36,39] name[40,44] )[44,45] ;[45,46] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body: ExpressionStatement[0,46]
    expression: LogicalExpression[0,45] operator="??"
      left: UnaryExpression[1,25] prefix operator="void"
        argument: Identifier[22,25] name="foo"
      right: BinaryExpression[31,44] operator="!=="
        left: Identifier[31,35] name="bar1"
        right: Identifier[40,44] name="bar2"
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
void/* keep-left */foo??bar1!==bar2;
```

## prints {"mode":"copy"}: code

```
(void /* keep-left */ foo) ?? (bar1 !== bar2);

```
