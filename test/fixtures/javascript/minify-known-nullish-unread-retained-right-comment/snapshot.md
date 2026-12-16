## tokenizes: tokens

```
([0,1] void[1,5] name[6,9] )[9,10] ??[11,13] ([14,15] comment[15,31|17,29|15,17]/* name[32,36] ==/!=/===/!==[37,40] name[41,45] )[45,46] ;[46,47] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body: ExpressionStatement[0,47]
    expression: LogicalExpression[0,46] operator="??"
      left: UnaryExpression[1,9] prefix operator="void"
        argument: Identifier[6,9] name="foo"
      right: BinaryExpression[32,45] operator="!=="
        left: Identifier[32,36] name="bar1"
        right: Identifier[41,45] name="bar2"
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
void foo??/* keep-right */bar1!==bar2;
```

## prints {"mode":"copy"}: code

```
(void foo) ?? (/* keep-right */ bar1 !== bar2);

```
