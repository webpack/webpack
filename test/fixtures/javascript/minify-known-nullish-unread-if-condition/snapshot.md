## tokenizes: tokens

```
if[0,2] ([2,3] ([3,4] void[4,8] name[9,12] )[12,13] ??[14,16] ([17,18] name[18,22] ==/!=/===/!==[23,26] name[27,31] )[31,32] )[32,33] ;[33,34] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: IfStatement[0,34]
    test: LogicalExpression[3,32] operator="??"
      left: UnaryExpression[4,12] prefix operator="void"
        argument: Identifier[9,12] name="foo"
      right: BinaryExpression[18,31] operator="!=="
        left: Identifier[18,22] name="bar1"
        right: Identifier[27,31] name="bar2"
    consequent: EmptyStatement[33,34]
```

## prints {"mode":"beautify"}: code

```
if (void foo ?? bar1 !== bar2) ;
```

## prints {"mode":"minify"}: code

```
if(void foo??bar1!==bar2);
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
foo,bar1!==bar2;
```

## prints {"mode":"copy"}: code

```
if((void foo) ?? (bar1 !== bar2));

```
