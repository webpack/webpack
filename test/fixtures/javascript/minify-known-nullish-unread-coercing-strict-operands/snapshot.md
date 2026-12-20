## tokenizes: tokens

```
([0,1] void[1,5] name[6,9] )[9,10] ??[11,13] ([14,15] +/-[15,16] name[16,20] ==/!=/===/!==[21,24] +/-[25,26] name[26,30] )[30,31] ;[31,32] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ExpressionStatement[0,32]
    expression: LogicalExpression[0,31] operator="??"
      left: UnaryExpression[1,9] prefix operator="void"
        argument: Identifier[6,9] name="foo"
      right: BinaryExpression[15,30] operator="!=="
        left: UnaryExpression[15,20] prefix operator="+"
          argument: Identifier[16,20] name="bar1"
        right: UnaryExpression[25,30] prefix operator="+"
          argument: Identifier[26,30] name="bar2"
```

## prints {"mode":"beautify"}: code

```
void foo ?? +bar1 !== +bar2;
```

## prints {"mode":"minify"}: code

```
void foo??+bar1!==+bar2;
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
foo,+bar1,+bar2;
```

## prints {"mode":"copy"}: code

```
(void foo) ?? (+bar1 !== +bar2);

```
